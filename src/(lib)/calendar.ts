import { Formats, dateFnsLocalizer } from "react-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import ptBR from "date-fns/locale/pt-BR";

const _start = new Date().setHours( 7, 0, 0 )
const _end = new Date().setHours( 23, 0, 0 )
export const start = new Date( _start )
export const end = new Date( _end )
export const tomorrow = new Date( start.getDate() + 1000 * 60 * 60 * 24 )

export const messages = {
    date: 'Data',
    time: 'Hora',
    event: 'Evento',
    allDay: 'Dia Inteiro',
    week: 'Semana',
    work_week: 'Semana útil',
    day: 'Dia',
    month: 'Mês',
    previous: ' << ',
    next: ' >> ',
    yesterday: 'Ontem',
    tomorrow: 'Amanhã',
    today: 'Hoje',
    agenda: 'Agenda',

    noEventsInRange: 'Nenhum evento no intervalo',

    showMore: ( total: number ) => `+${ total } mais`,
}

export const localizer = dateFnsLocalizer( {
    format,
    parse,
    startOfWeek: () => startOfWeek( new Date(), { weekStartsOn: 1 } ),
    getDay,
    locales: {
        'pt-br': ptBR
    }
} );

export const formats: Formats = {
    weekdayFormat: ( date: Date ) => format( date, 'eee', { locale: ptBR } ),
    dayFormat: ( date: Date ) => format( date, 'dd - eeeeee', { locale: ptBR } ),
}

