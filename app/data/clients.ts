export type Client = {
  name: string;
  short: string;
  logo: string;
  sector: string;
};

export const CLIENTS: Client[] = [
  {
    name: "Indian Institute of Technology Bhopal",
    short: "IIT Bhopal",
    logo: "/clients/iit-bhopal.png",
    sector: "Academia & Research",
  },
  {
    name: "Indian Institute of Technology Jammu",
    short: "IIT Jammu",
    logo: "/clients/iit-jammu.png",
    sector: "Academia & Research",
  },
  {
    name: "Indian Institute of Technology Mandi",
    short: "IIT Mandi",
    logo: "/clients/iit-mandi.png",
    sector: "Academia & Research",
  },
  {
    name: "Indian Institute of Technology Patna",
    short: "IIT Patna",
    logo: "/clients/iit-patna.png",
    sector: "Academia & Research",
  },
  {
    name: "Indian Institute of Technology Kanpur",
    short: "IIT Kanpur",
    logo: "/clients/iit-kanpur.png",
    sector: "Academia & Research",
  },
  {
    name: "Punjab Engineering College, Chandigarh",
    short: "PEC Chandigarh",
    logo: "/clients/pec-chandigarh.png",
    sector: "Academia & Research",
  },
  {
    name: "Jaypee Institute of Information Technology",
    short: "JIIT Noida",
    logo: "/clients/jiit.png",
    sector: "Academia & Research",
  },
  {
    name: "Capital Region Urban Transport",
    short: "CRUT",
    logo: "/clients/crut.png",
    sector: "Urban Transport",
  },
  {
    name: "Government Agencies",
    short: "Government Agencies",
    logo: "/clients/government-agencies.png",
    sector: "Government",
  },
];

export const CLIENT_SECTORS = [
  "Academia & Research",
  "Government",
  "Urban Transport",
  "Industry",
];
