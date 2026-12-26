import type { StaticImageData } from "next/image";
import heroDay from "@/assets/photos/hero-day.jpg";
import nightMatch from "@/assets/photos/night-match.jpg";
import owners from "@/assets/photos/owners.jpg";
import cornerFlag from "@/assets/photos/corner-flag.jpg";
import sportFootball from "@/assets/photos/sport-football.jpg";
import sportCricket from "@/assets/photos/sport-cricket.jpg";
import sportBadminton from "@/assets/photos/sport-badminton.jpg";
import sportBasketball from "@/assets/photos/sport-basketball.jpg";
import turfBanyanArena from "@/assets/photos/turf-banyan-arena.jpg";
import turfRooftopSix from "@/assets/photos/turf-rooftop-six.jpg";
import turfLongRoomNets from "@/assets/photos/turf-long-room-nets.jpg";
import turfShuttleHouse from "@/assets/photos/turf-shuttle-house.jpg";
import turfLakesideKickoff from "@/assets/photos/turf-lakeside-kickoff.jpg";
import turfHalfCourtHoops from "@/assets/photos/turf-half-court-hoops.jpg";
import turfNorthEndBox from "@/assets/photos/turf-north-end-box.jpg";
import turfCornerKickClub from "@/assets/photos/turf-corner-kick-club.jpg";
import turfSmashPoint from "@/assets/photos/turf-smash-point.jpg";
import turfSatmasjidCourts from "@/assets/photos/turf-satmasjid-courts.jpg";
import turfDohsFive from "@/assets/photos/turf-dohs-five.jpg";
import turfLinkRoadBox from "@/assets/photos/turf-link-road-box.jpg";

type License = "CC0 1.0" | "CC BY 2.0" | "CC BY 3.0" | "CC BY-SA 3.0" | "CC BY-SA 4.0";

export type Photo = {
  image: StaticImageData;
  alt: string;
  author: string;
  license: License;
  source: string;
};

export const licenseUrls: Record<License, string> = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

const commons = "https://commons.wikimedia.org/wiki/File:";

export const photos = {
  heroDay: {
    image: heroDay,
    alt: "A bright artificial turf football pitch on a sunny day",
    author: "The Regents International School Bangkok",
    license: "CC BY-SA 4.0",
    source: `${commons}Artificial_Turf_Football_Field_at_Regent%27s_International_School_Bangkok.jpg`,
  },
  nightMatch: {
    image: nightMatch,
    alt: "Players chasing the ball on an artificial turf pitch at night",
    author: "PattayaPatrol",
    license: "CC BY-SA 4.0",
    source: `${commons}DFC_5331_A_late-night_match_at_Klet_Kaeo_a_player_in_red_sprints_toward_goal_as_defenders_close_in_under_the_floodlights.jpg`,
  },
  owners: {
    image: owners,
    alt: "A small fenced football turf on a green hillside",
    author: "Varus111",
    license: "CC BY 3.0",
    source: `${commons}Bondone_7936.jpg`,
  },
  cornerFlag: {
    image: cornerFlag,
    alt: "Corner flag on an empty turf pitch under a stormy sky",
    author: "Bálint Sallói",
    license: "CC BY-SA 4.0",
    source: `${commons}Artificial_turf_field_in_Balassagyarmat.jpg`,
  },
  football: {
    image: sportFootball,
    alt: "Corner of a football pitch with trees behind it",
    author: "Lionel Allorge",
    license: "CC BY-SA 3.0",
    source: `${commons}Voisins-le-Bretonneux_2012_048.jpg`,
  },
  cricket: {
    image: sportCricket,
    alt: "A red and white cricket ball on grass",
    author: "Acabashi",
    license: "CC BY-SA 4.0",
    source: `${commons}Cricket_ball_at_Highgate_Cricket_Club,_Crouch_End,_London_01.jpg`,
  },
  badminton: {
    image: sportBadminton,
    alt: "A white feather shuttlecock on a dark background",
    author: "Tim Reckmann",
    license: "CC BY 2.0",
    source: `${commons}Badminton-Ball_(13550266595).jpg`,
  },
  basketball: {
    image: sportBasketball,
    alt: "A basketball dropping through the hoop",
    author: "Ildar Sagdejev (Specious)",
    license: "CC BY-SA 4.0",
    source: `${commons}2011-06-07_Basketball_in_hoop_still_shot.jpg`,
  },
  banyanArena: {
    image: turfBanyanArena,
    alt: "Artificial turf pitch with a covered stand behind it",
    author: "ACBahn",
    license: "CC BY 3.0",
    source: `${commons}Tivoli-Traingsplatz.jpg`,
  },
  rooftopSix: {
    image: turfRooftopSix,
    alt: "Wide artificial turf pitch with city buildings in the distance",
    author: "掬茶",
    license: "CC BY-SA 3.0",
    source: `${commons}Football_field_of_the_Nishi-Chiba_Campus,_Chiba_University.jpg`,
  },
  longRoomNets: {
    image: turfLongRoomNets,
    alt: "A cricket practice net with a green batting strip",
    author: "Acabashi",
    license: "CC BY-SA 4.0",
    source: `${commons}Dunmow_Cricket_Club_cricket_practice_nets,_Great_Dunmow,_Essex,_England_04.jpg`,
  },
  shuttleHouse: {
    image: turfShuttleHouse,
    alt: "Indoor badminton hall with green courts and wooden walls",
    author: "Ruturajpol",
    license: "CC BY-SA 4.0",
    source: `${commons}Badminton_Court_at_IITD.jpg`,
  },
  lakesideKickoff: {
    image: turfLakesideKickoff,
    alt: "Striped artificial turf pitch under floodlights at dusk",
    author: "Nguyendinh Deptrai",
    license: "CC0 1.0",
    source: `${commons}Bong_da_mini.jpg`,
  },
  halfCourtHoops: {
    image: turfHalfCourtHoops,
    alt: "Outdoor basketball court painted green and yellow",
    author: "Samos@Wikipedia Project",
    license: "CC BY-SA 4.0",
    source: `${commons}Outdoor_Basketball_Court_in_Karlovasi,_Samos.jpg`,
  },
  northEndBox: {
    image: turfNorthEndBox,
    alt: "People playing cricket on a turf closed in by tall nets",
    author: "Saiphani02",
    license: "CC BY-SA 4.0",
    source: `${commons}Cricket_nets_in_Vijayawada.jpg`,
  },
  cornerKickClub: {
    image: turfCornerKickClub,
    alt: "White goal on an artificial turf pitch at night",
    author: "Tdorante10",
    license: "CC BY-SA 4.0",
    source: `${commons}Chelsea_Waterside_Pk_td_(2018-11-23)_94_-_Athletic_Field.jpg`,
  },
  smashPoint: {
    image: turfSmashPoint,
    alt: "Row of badminton courts in a large indoor hall",
    author: "D3athSkulll",
    license: "CC0 1.0",
    source: `${commons}IIITM_Gwalior_indoor_sports_hall.png`,
  },
  satmasjidCourts: {
    image: turfSatmasjidCourts,
    alt: "Indoor wooden court marked for basketball and badminton",
    author: "Lowran Samfapo",
    license: "CC BY-SA 4.0",
    source: `${commons}HK_SSP_LCK_%E8%8D%94%E6%9E%9D%E8%A7%92%E5%85%AC%E5%9C%92%E9%AB%94%E8%82%B2%E9%A4%A8_Lai_Chi_Kok_Sports_Centre_interior_basketball_court_Dec_2016_Lnv2_02.jpg`,
  },
  dohsFive: {
    image: turfDohsFive,
    alt: "Artificial turf pitch in daylight, seen from under a tree",
    author: "Argoel2",
    license: "CC0 1.0",
    source: `${commons}Cancha_el_Lirio.jpg`,
  },
  linkRoadBox: {
    image: turfLinkRoadBox,
    alt: "Cricket nets over two artificial turf strips",
    author: "SimonBillinton",
    license: "CC BY-SA 4.0",
    source: `${commons}Edward_Alleyn_Cricket_Club_Nets.jpg`,
  },
} satisfies Record<string, Photo>;
