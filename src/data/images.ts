const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`

// Every photo below was downloaded and visually verified to match its label.
export const images = {
  heroConstruction: u('photo-1541888946425-d81bb19240f5'),
  constructionSiteAerial: u('photo-1504307651254-35680f356dfd'),
  electricianWorker: u('photo-1621905251189-08b45d6a269e'),
  engineersSketching: u('photo-1581094288338-2314dddb7ece'),
  engineerBlueprintDesk: u('photo-1503387762-592deb58ef4e'),
  railFreightTrain: u('photo-1474487548417-781cb71495f3'),
  railTrackConstruction: u('photo-1767387380270-9b80ea81c275'),
  railwaySleepersClose: u('photo-1794520284542-97d79d16bdff'),
  railwayPlatformConstruction: u('photo-1795116826586-98f799c02d26'),
  railwayBridgeTrack: u('photo-1683253666886-c104d1ce1e1d'),
  railTrackAerial: u('photo-1769977747813-945009d323c6'),
  railwayWorkersTrack: u('photo-1681812508281-7589b75b2e46'),
  railwayBrushCutting: u('photo-1793440890401-5aed5b9d7a15'),
  portContainerTerminal: u('photo-1494412574643-ff11b0a5c1c3'),
  privateJetAirport: u('photo-1540962351504-03099e0a754b'),
  aerialHighwayInterchange: u('photo-1465447142348-e9952c393450'),
  transmissionTowersSunset: u('photo-1473341304170-971dccb5ac1e'),
  powerLineWorker: u('photo-1555963966-b7ae5404b6ed'),
  citySkylineDusk: u('photo-1486325212027-8081e485255e'),
  lookingUpSkyscrapers: u('photo-1486406146926-c627a92ad1ab'),
  modernCurvedArchitecture: u('photo-1518005020951-eccb494ad742'),
  cityStreetDusk: u('photo-1519501025264-65ba15a82390'),
  officeCorridor: u('photo-1497366216548-37526070297c'),
  officeLoftTeam: u('photo-1559136555-9303baea8ebd'),
  officeTownHall: u('photo-1556761175-5973dc0f32e7'),
  teamCafeLaptop: u('photo-1507209696998-3c532be9b2b5'),
  teamMeetingGesture: u('photo-1517245386807-bb43f82c33c4'),
  teamCollabLaptop: u('photo-1551836022-d5d88e9218df'),
  teamStickyNotes: u('photo-1590402494587-44b71d7772f6'),
  handshake: u('photo-1521791136064-7986c2920216'),
  teamHighFiveSuccess: u('photo-1600880292203-757bb62b4baf'),

  portraitManSenior: u('photo-1472099645785-5658abf4ff4e'),
  portraitWomanBlazer: u('photo-1573497019940-1c28c88b4f3e'),
  portraitManGlasses: u('photo-1560250097-0b93528c311a'),
  portraitWomanStudio: u('photo-1580489944761-15a19d654956'),
}

export function fallbackSrc(seed: string, w = 1600, h = 900) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`
}
