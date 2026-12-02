// Team members shown on the contact page.
// `focus` is the CSS object-position used to keep the face in frame when the photo is cropped.
export const team = [
    {
        name: "Damir Furjan",
        roleKey: "contact.role-owner",
        ownRow: true, // shown on a separate row below the others on desktop
        image: "/img/team/damir-furjan.jpg",
        focus: "15% 30%",
    },
    {
        name: "Klementina Furjan",
        role: "CEO, Logistics Manager",
        image: "/img/team/klementina-furjan.jpg",
        focus: "61% 30%",
        phone: "+385 42 611 034",
        mobile: "+385 99 819 9941",
        email: "klementina.furjan@logx.hr",
    },
    {
        name: "Ines Jambrek Ploh",
        role: "Logistics Manager",
        image: "/img/team/ines-jambrek-ploh.jpg",
        focus: "50% 20%",
        phone: "+385 42 611 086",
        mobile: "+385 99 819 9942",
        email: "ines.jambrek-ploh@logx.hr",
    },
    {
        name: "Nikolina Trakoštanec",
        role: "Logistics Manager",
        image: "/img/team/nikolina-trakostanec.jpg",
        focus: "63% 30%",
        phone: "+385 42 420 758",
        mobile: "+385 99 818 8812",
        email: "nikolina.trakostanec@logx.hr",
    },
    {
        name: "Denis Novoselec",
        role: "Logistics Manager",
        image: "/img/team/denis-novoselec.jpg",
        focus: "16% 25%",
        phone: "+385 42 420 708",
        mobile: "+385 99 389 9942",
        email: "denis.novoselec@logx.hr",
    },
];

export const office = {
    address: ["Splitska 8", "42000 Varaždin"],
    hours: "08:00 - 16:00",
};

export const telHref = (number) => `tel:${number.replace(/\s/g, "")}`;
