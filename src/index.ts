import { Calendar } from "@fullcalendar/core";
import ptBrLocale from "@fullcalendar/core/locales/pt-br";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import timeGridPlugin from "@fullcalendar/timegrid";
import "./index.css";

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

document.addEventListener("DOMContentLoaded", () => {
  const calendarEl: HTMLElement = document.getElementById("calendar")!;

  const calendar = new Calendar(calendarEl, {
    plugins: [interactionPlugin, dayGridPlugin, listPlugin, timeGridPlugin],
    now: Date.now(), // current date
    editable: true, // enable draggable events
    aspectRatio: 1.8,
    initialDate: new Date(), // ou use uma data fixa: '2025-04-01'
    scrollTime: "00:00", // undo default 6am scrollTime
    headerToolbar: {
      left: "today prev,next",
      center: "title",
      right: "dayGridMonth",
    },
    titleFormat: (date) => {
      console.log(date);
      const formatter = new Intl.DateTimeFormat("pt-BR", {
        month: "long",
        year: "numeric",
      });

      const parts = date.end ? formatter.formatToParts(date.end.marker) : [];
      const month = parts.find((p) => p.type === "month")?.value;
      const year = parts.find((p) => p.type === "year")?.value;

      return `${capitalize(month!)}/${year}`;
    },
    initialView: "dayGridMonth",
    views: {
      resourceTimelineThreeDays: {
        type: "dayGridMonth",
        duration: { days: 1 },
        buttonText: "1 day",
      },
    },
    locale: ptBrLocale,
    // firstDay: 1, // start week on Monday
    events: [
      {
        id: "1",
        start: "2025-04-27T08:00:00",
        title: "Apartamento 31",
        allDay: true,
        backgroundColor: "#ff10f3",
        borderColor: "#ff10f3",
        textColor: "#fff",
      },
      {
        id: "2",
        start: "2025-05-01T08:00:00",
        title: "Apartamento 35",
        allDay: true,
        backgroundColor: "#0000FF",
        borderColor: "#0000FF",
        textColor: "#fff",
      },
      {
        id: "3",
        start: "2025-06-14T08:00:00",
        title: "Apartamento 26",
        allDay: true,
        backgroundColor: "#B22222",
        borderColor: "#B22222",
        textColor: "#fff",
      },
      {
        id: "4",
        start: "2025-06-21T08:00:00",
        title: "Apartamento 15",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "5",
        start: "2025-07-06T08:00:00",
        title: "Apartamento 12",
        allDay: true,
        backgroundColor: "#D6CA98",
        borderColor: "#D6CA98",
        textColor: "#000",
      },
      {
        id: "6",
        start: "2025-07-19T08:00:00",
        title: "Apartamento 11",
        allDay: true,
        backgroundColor: "#655A7C",
        borderColor: "#655A7C",
        textColor: "#FFF",
      },
      {
        id: "8",
        start: "2025-08-09T08:00:00",
        title: "Apartamento 35",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "9",
        start: "2025-11-22T08:00:00",
        title: "Apartamento 04",
        allDay: true,
        backgroundColor: "#cf270a",
        borderColor: "#cf270a",
        textColor: "#fff",
      },
      {
        id: "10",
        start: "2025-09-27T08:00:00",
        title: "Apartamento 12",
        allDay: true,
        backgroundColor: "#0013ff",
        borderColor: "#0013ff",
        textColor: "#fff",
      },
      {
        id: "11",
        start: "2025-09-26T08:00:00",
        title: "Apartamento 35",
        allDay: true,
        backgroundColor: "#0000FF",
        borderColor: "#0000FF",
        textColor: "#fff",
      },
      {
        id: "12",
        start: "2025-11-08T08:00:00",
        title: "Apartamento 34",
        allDay: true,
        backgroundColor: "#cf270a",
        borderColor: "#cf270a",
        textColor: "#fff",
      },
      {
        id: "13",
        start: "2025-10-26T08:00:00",
        title: "Apartamento 15",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "14",
        start: "2025-11-20T08:00:00",
        title: "Apartamento 22",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "15",
        start: "2025-12-06T08:00:00",
        title: "Apartamento 31",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "16",
        start: "2025-12-25T08:00:00",
        title: "Apartamento 05",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "17",
        start: "2025-12-24T08:00:00",
        title: "Apartamento 06",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "18",
        start: "2025-12-31T08:00:00",
        title: "Apartamento 05",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "19",
        start: "2026-02-07T08:00:00",
        title: "Apartamento 12",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "20",
        start: "2025-12-28T08:00:00",
        title: "Apartamento 06",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "21",
        start: "2026-01-17T08:00:00",
        title: "Apartamento 26",
        allDay: true,
        backgroundColor: "#AFC1D6",
        borderColor: "#AFC1D6",
        textColor: "#000",
      },
      {
        id: "22",
        start: "2026-02-28T08:00:00",
        title: "Apartamento 36",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "23",
        start: "2026-04-26T08:00:00",
        title: "Apartamento 31",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "24",
        start: "2026-03-21T08:00:00",
        title: "Apartamento 04",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "25",
        start: "2026-03-28T08:00:00",
        title: "Apartamento 35",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "26",
        start: "2026-06-13T08:00:00",
        title: "Apartamento 05",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "27",
        start: "2026-05-23T08:00:00",
        title: "Apartamento 34",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "29",
        start: "2026-06-14T08:00:00",
        title: "Apartamento 05",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "30",
        start: "2026-08-16T08:00:00",
        title: "Apartamento 02",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "31",
        start: "2026-07-19T08:00:00",
        title: "Apartamento 15",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "32",
        start: "2026-07-18T08:00:00",
        title: "Apartamento 23",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "33",
        start: "2026-08-09T08:00:00",
        title: "Apartamento 33",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "34",
        start: "2026-08-22T08:00:00",
        title: "Apartamento 03",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "35",
        start: "2026-09-26T08:00:00",
        title: "Apartamento 35",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "36",
        start: "2026-10-17T08:00:00",
        title: "Apartamento 23",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "37",
        start: "2026-11-14T08:00:00",
        title: "Apartamento 01",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      },
      {
        id: "38",
        start: "2026-12-06T08:00:00",
        title: "Apartamento 15",
        allDay: true,
        backgroundColor: "#3A86FF",
        borderColor: "#3A86FF",
        textColor: "#fff",
      }
    ],
    themeSystem: "standard",
  });

  calendar.render();
});
