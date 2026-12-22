/** Melbourne localities the coverage checker can confirm. Any other name asks the visitor to call. */
export const servicedSuburbs = `
  Abbotsford, Aberfeldie, Aintree, Airport West, Albanvale, Albert Park, Albion, Alphington, Altona, Altona Meadows,
  Altona North, Ardeer, Armadale, Arthurs Creek, Arthurs Seat, Ascot Vale, Ashburton, Ashwood, Aspendale, Aspendale
  Gardens, Attwood, Avondale Heights, Avonsleigh, Badger Creek, Balaclava, Balnarring, Balnarring Beach, Balwyn, Balwyn
  North, Bangholme, Baxter, Bayles, Bayswater, Bayswater North, Beaconsfield, Beaconsfield Upper, Beaumaris, Beenak,
  Belgrave, Belgrave Heights, Belgrave South, Bellfield, Bend of Islands, Bentleigh, Bentleigh East, Berwick, Beveridge,
  Big Pats Creek, Bittern, Black Rock, Blackburn, Blackburn North, Blackburn South, Blairgowrie, Blind Bight, Bonbeach,
  Boneo, Bonnie Brook, Boronia, Botanic Ridge, Box Hill, Box Hill North, Box Hill South, Braeside, Braybrook, Briar
  Hill, Brighton, Brighton East, Broadmeadows, Brookfield, Brooklyn, Bruces Creek, Brunswick, Brunswick East, Brunswick
  West, Bulla, Bulleen, Bundoora, Bunyip, Bunyip North, Burnley, Burnside, Burnside Heights, Burwood, Burwood East,
  Cairnlea, Calder Park, Caldermeade, Cambarville, Camberwell, Campbellfield, Cannons Creek, Canterbury, Cape Schanck,
  Capel Sound, Cardinia, Carlton, Carlton North, Carnegie, Caroline Springs, Carrum, Carrum Downs, Catani, Caulfield,
  Caulfield East, Caulfield North, Caulfield South, Chadstone, Chelsea, Chelsea Heights, Cheltenham, Chirnside Park,
  Christmas Hills, Chum Creek, Clarinda, Clarkefield, Clayton, Clayton South, Clematis, Clifton Hill, Clyde, Clyde
  North, Cobblebank, Coburg, Coburg North, Cockatoo, Cocoroc, Coldstream, Collingwood, Coolaroo, Cora Lynn, Cottles
  Bridge, Craigieburn, Cranbourne, Cranbourne East, Cranbourne North, Cranbourne South, Cranbourne West, Cremorne, Crib
  Point, Croydon, Croydon Hills, Croydon North, Croydon South, Dallas, Dalmore, Dandenong, Dandenong North, Dandenong
  South, Deanside, Deepdene, Deer Park, Delahey, Derrimut, Devon Meadows, Dewhurst, Diamond Creek, Diggers Rest, Dingley
  Village, Dixons Creek, Docklands, Don Valley, Doncaster, Doncaster East, Donnybrook, Donvale, Doreen, Doveton,
  Dromana, Eaglemont, East Keilor, East Malvern, East Melbourne, East Warburton, Eden Park, Edithvale, Elsternwick,
  Eltham, Eltham North, Elwood, Emerald, Endeavour Hills, Epping, Essendon, Essendon Fields, Essendon North, Essendon
  West, Eumemmerring, Exford, Eynesbury, Fairfield, Fawkner, Fernshaw, Ferntree Gully, Ferny Creek, Fieldstone, Fingal,
  Fitzroy, Fitzroy North, Five Ways, Flemington, Flinders, Footscray, Forest Hill, Frankston, Frankston North, Frankston
  South, Fraser Rise, Gardenvale, Garfield, Garfield North, Gembrook, Gilderoy, Gladstone Park, Gladysdale, Glen Huntly,
  Glen Iris, Glen Waverley, Glenroy, Gowanbrae, Grangefields, Greensborough, Greenvale, Gruyere, Guys Hill, Hadfield,
  Hallam, Hampton, Hampton East, Hampton Park, Harkaway, Harkness, Hastings, Hawthorn, Hawthorn East, Healesville, Heath
  Hill, Heatherton, Heathmont, Heidelberg, Heidelberg Heights, Heidelberg West, Highett, Hillside, HMAS Cerberus,
  Hoddles Creek, Hoppers Crossing, Hughesdale, Humevale, Huntingdale, Hurstbridge, Iona, Ivanhoe, Ivanhoe East, Jacana,
  Junction Village, Kalkallo, Kallista, Kalorama, Kangaroo Ground, Kealba, Keilor, Keilor Downs, Keilor East, Keilor
  Lodge, Keilor North, Keilor Park, Kensington, Kew, Kew East, Keysborough, Kilsyth, Kilsyth South, Kinglake, Kinglake
  Central, Kinglake West, Kings Park, Kingsbury, Kingsville, Knoxfield, Koo Wee Rup, Koo Wee Rup North, Kunyung,
  Kurunjang, Lalor, Lang Lang, Lang Lang East, Langwarrin, Langwarrin South, Launching Place, Laverton, Laverton North,
  Lilydale, Little River, Longwarry, Lower Plenty, Lynbrook, Lyndhurst, Lysterfield, Lysterfield South, Macclesfield,
  Macleod, Maidstone, Main Ridge, Malvern, Malvern East, Mambourin, Manor Lakes, Maribyrnong, Maryknoll, Matlock,
  McCrae, McKinnon, McMahons Creek, Meadow Heights, Melbourne, Melbourne Airport, Melbourne CBD, Melton, Melton South,
  Melton West, Mentone, Menzies Creek, Mernda, Merricks, Merricks Beach, Merricks North, Mickleham, Middle Park, Mill
  Park, Millgrove, Mitcham, Modella, Monbulk, Monomeith, Mont Albert, Mont Albert North, Montmorency, Montrose, Moonee
  Ponds, Moorabbin, Moorabbin Airport, Moorooduc, Mooroolbark, Morang South, Mordialloc, Mornington, Mount Burnett,
  Mount Cottrell, Mount Dandenong, Mount Eliza, Mount Evelyn, Mount Martha, Mount Toolebewong, Mount Waverley, Mulgrave,
  Murrumbeena, Nangana, Nar Nar Goon, Nar Nar Goon North, Narre Warren, Narre Warren East, Narre Warren North, Narre
  Warren South, Newport, Niddrie, Noble Park, Noble Park North, North Melbourne, North Warrandyte, Northcote, Notting
  Hill, Nunawading, Nutfield, Nyora, Oak Park, Oaklands Junction, Oakleigh, Oakleigh East, Oakleigh South, Officer,
  Officer South, Olinda, Ormond, Pakenham, Pakenham South, Pakenham Upper, Panton Hill, Park Orchards, Parkdale,
  Parkville, Parwan, Pascoe Vale, Pascoe Vale South, Patterson Lakes, Pearcedale, Plenty, Plumpton, Point Cook, Point
  Leo, Port Melbourne, Portsea, Powelltown, Prahran, Preston, Princes Hill, Quandong, Ravenhall, Red Hill, Red Hill
  South, Reefton, Research, Reservoir, Richmond, Ringwood, Ringwood East, Ringwood North, Ripponlea, Rockbank, Rosanna,
  Rosebud, Rosebud West, Rowville, Roxburgh Park, Rye, Rythdale, Safety Beach, Sandhurst, Sandringham, Sassafras,
  Scoresby, Seabrook, Seaford, Seaholme, Seddon, Selby, Seville, Seville East, Sherbrooke, Shoreham, Silvan, Skye,
  Smiths Gully, Somers, Somerton, Somerville, Sorrento, South Kingsville, South Melbourne, South Morang, South Wharf,
  South Yarra, Southbank, Spotswood, Springvale, Springvale South, St Albans, St Andrews, St Andrews Beach, St Helena,
  St Kilda, St Kilda East, St Kilda West, Steels Creek, Strathewen, Strathmore, Strathmore Heights, Strathtulloh,
  Sunbury, Sunshine, Sunshine North, Sunshine West, Surrey Hills, Sydenham, Tarneit, Tarrawarra, Taylors Hill, Taylors
  Lakes, Tecoma, Templestowe, Templestowe Lower, Tenby Point, The Basin, The Patch, Thomastown, Thornbury, Thornhill
  Park, Three Bridges, Tonimbuk, Toolangi, Toolern Vale, Tooradin, Toorak, Toorongo, Tootgarook, Tottenham, Travancore,
  Tremont, Truganina, Tuerong, Tullamarine, Tyabb, Tynong, Tynong North, Upper Ferntree Gully, Upwey, Vermont, Vermont
  South, Vervale, Viewbank, Wandin East, Wandin North, Wantirna, Wantirna South, Warburton, Warburton East, Warneet,
  Warrandyte, Warrandyte North, Warrandyte South, Warranwood, Watsonia, Watsonia North, Watsons Creek, Wattle Glen,
  Wattle Park, Weir Views, Werribee, Werribee South, Wesburn, West Footscray, West Melbourne, Westmeadows, Wheelers
  Hill, Whittlesea, Wildwood, Williams Landing, Williamstown, Williamstown North, Windsor, Wollert, Wonga Park,
  Woodstock, Woori Yallock, Wyndham Vale, Yallambie, Yan Yean, Yannathan, Yarra Glen, Yarra Junction, Yarrambat,
  Yarraville, Yellingbo, Yering, Yuroke
`.split(',').map(name => name.trim().replace(/\s+/g, ' '));
