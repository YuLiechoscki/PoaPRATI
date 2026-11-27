'use strict';

function icsText(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
}

function utcStamp(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

// O horário oficial de Brasília é UTC−03:00 no período do catálogo.
function sessionTime(date, time) {
  return utcStamp(new Date(`${date}T${time}:00-03:00`));
}

function foldCalendarLine(line) {
  const encoder = new TextEncoder();
  let current = '';
  let length = 0;
  const chunks = [];
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (length + bytes > 75) {
      chunks.push(current);
      current = ' ';
      length = 1;
    }
    current += char;
    length += bytes;
  }
  return [...chunks, current].join('\r\n');
}

function calendarContent(event, selection) {
  const timestamp = utcStamp(new Date());
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//POA Pra Ti//Agenda de eventos//PT-BR', 'CALSCALE:GREGORIAN'];
  for (const session of selection) {
    lines.push('BEGIN:VEVENT', `UID:${event.slug}-${session.date}-${session.start || 'dia'}@poaprati`, 'DTSTAMP:' + timestamp);
    if (session.start) {
      lines.push('DTSTART:' + sessionTime(session.date, session.start));
      if (session.end) lines.push('DTEND:' + sessionTime(session.date, session.end));
    } else {
      lines.push('DTSTART;VALUE=DATE:' + session.date.replaceAll('-', ''));
      lines.push('DTEND;VALUE=DATE:' + shift(session.date, 1).replaceAll('-', ''));
    }
    lines.push('SUMMARY:' + icsText(event.title), 'LOCATION:' + icsText(mapQuery(event)),
      'DESCRIPTION:' + icsText(event.description + (session.start ? '' : '\nHorário a consultar na fonte oficial.')),
      'URL:' + event.sourceUrl, 'END:VEVENT');
  }
  return [...lines, 'END:VCALENDAR', ''].map(foldCalendarLine).join('\r\n');
}

function downloadCalendar(event, selection) {
  const file = new Blob([calendarContent(event, selection)], {type:'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = event.slug + '.ics';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
