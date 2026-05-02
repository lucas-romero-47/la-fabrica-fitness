import React from 'react';

const musculacionHours = [
  { day: 'Lun – Vie', time: '07:00 — 22:00' },
  { day: 'Sábados', time: '09:00 — 18:00' },
  { day: 'Feriados', time: '10:00 — 15:00' },
];

const scheduleMatrix = [
  { time: '08:00', lun: 'Funcional', mar: 'Funcional', mie: 'Funcional', jue: 'Funcional', vie: 'Funcional' },
  { time: '09:00', lun: 'Funcional', mar: 'Funcional', mie: 'Funcional', jue: 'Funcional', vie: 'Funcional' },
  { time: '14:00', lun: null,        mar: null,        mie: 'Calistenia', jue: null,        vie: null },
  { time: '15:00', lun: 'Bodylocal', mar: null,        mie: 'Bodylocal',  jue: null,        vie: 'Bodylocal' },
  { time: '16:00', lun: 'Stretching',mar: 'Abd + HIIT',mie: 'Stretching', jue: 'Abd + HIIT',vie: 'Stretching' },
  { time: '17:00', lun: 'Funcional', mar: 'Funcional', mie: 'Funcional', jue: 'Funcional', vie: 'Funcional' },
  { time: '18:00', lun: 'Funcional', mar: 'Funcional', mie: 'Funcional', jue: 'Funcional', vie: 'Funcional' },
  { time: '19:00', lun: 'Cross',     mar: 'Cross',     mie: 'Cross',     jue: 'Cross',     vie: 'Cross' },
  { time: '20:00', lun: 'Funcional', mar: 'Cross',     mie: 'Funcional', jue: 'Cross',     vie: 'Funcional' },
  { time: '21:00', lun: 'Cross',     mar: 'Calistenia',mie: 'Cross',     jue: 'Calistenia',vie: 'Cross' },
];

const saturdayClasses = [
  { time: '10:00', name: 'Abd + HIIT' },
  { time: '11:00', name: 'Calistenia' },
  { time: '12:00', name: 'Oly (Halterofilia)' },
  { time: '13:30', name: 'Gymnastic' },
];

const classColorMap = {
  'Funcional':    'tag-purple',
  'Cross':        'tag-cyan',
  'Calistenia':   'tag-yellow',
  'Bodylocal':    'tag-green',
  'Stretching':   'tag-pink',
  'Abd + HIIT':   'tag-red',
};

const ClassCell = ({ name }) => {
  if (!name) return <td className="sched-cell sched-cell-empty">—</td>;
  return (
    <td className="sched-cell">
      <span className={`sched-tag ${classColorMap[name] || ''}`}>{name}</span>
    </td>
  );
};

const Schedule = () => (
  <section className="section section-alt" id="horarios">
    <div className="container">
      <div className="section-header reveal">
        <span className="section-label">Horarios</span>
        <h2 className="section-title">Horarios de Clases</h2>
        <p className="section-subtitle">
          Encontrá el horario que se adapte a tu rutina. Clases de lunes a sábado.
        </p>
      </div>

      <div className="schedule-wrapper reveal">

        {/* Musculación */}
        <div className="schedule-block">
          <h3 className="schedule-block-title">
            <i className="fa-solid fa-dumbbell"></i> Musculación — Sala de Pesas
          </h3>
          <div className="sched-table-wrap sched-table-sm">
            <table className="sched-table">
              <thead>
                <tr>
                  <th>Día</th>
                  <th>Horario</th>
                </tr>
              </thead>
              <tbody>
                {musculacionHours.map((row, i) => (
                  <tr key={i}>
                    <td className="sched-label-cell">{row.day}</td>
                    <td><span className="schedule-time-badge">{row.time}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Clases Lunes a Viernes */}
        <div className="schedule-block">
          <h3 className="schedule-block-title">
            <i className="fa-solid fa-calendar-days"></i> Clases — Lunes a Viernes
          </h3>
          <div className="sched-table-wrap">
            <table className="sched-table">
              <thead>
                <tr>
                  <th className="sched-time-col">Horario</th>
                  <th>Lunes</th>
                  <th>Martes</th>
                  <th>Miércoles</th>
                  <th>Jueves</th>
                  <th>Viernes</th>
                </tr>
              </thead>
              <tbody>
                {scheduleMatrix.map((row, i) => (
                  <tr key={i}>
                    <td className="sched-time-cell">{row.time}</td>
                    <ClassCell name={row.lun} />
                    <ClassCell name={row.mar} />
                    <ClassCell name={row.mie} />
                    <ClassCell name={row.jue} />
                    <ClassCell name={row.vie} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sábados */}
        <div className="schedule-block">
          <h3 className="schedule-block-title">
            <i className="fa-solid fa-star"></i> Clases — Sábados
          </h3>
          <div className="sched-table-wrap sched-table-sm">
            <table className="sched-table">
              <thead>
                <tr>
                  <th>Horario</th>
                  <th>Clase</th>
                </tr>
              </thead>
              <tbody>
                {saturdayClasses.map((item, i) => (
                  <tr key={i}>
                    <td className="sched-time-cell">{item.time}</td>
                    <td className="sched-label-cell">{item.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default Schedule;
