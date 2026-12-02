import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

function getOptionalNumberParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return typeof value === 'number' && value !== 0 ? { [paramName]: value } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// Start URLs (startUrls)
		...getFixedCollectionParam(context, 'startUrls', itemIndex, 'values', 'mapValues'),
		// Maximum number of items on output (maxItems)
		maxItems: context.getNodeParameter('maxItems', itemIndex),
		// Search Keywords (keywords)
		...getFixedCollectionParam(context, 'keywords', itemIndex, 'values', 'mapValues'),
		// Date Range (Only works in Search) (dateRange)
		...getOptionalParam(context, 'dateRange', itemIndex),
		// Location / Region (location)
		...getOptionalParam(context, 'location', itemIndex),
		// Sort Type (sortType)
		...getOptionalParam(context, 'sortType', itemIndex),
		// Custom map function (customMapFunction)
		...getOptionalParam(context, 'customMapFunction', itemIndex),
		// Include Search Keywords (includeSearchKeywords)
		includeSearchKeywords: context.getNodeParameter('includeSearchKeywords', itemIndex),
		// Output format (outputFormat)
		...getOptionalParam(context, 'outputFormat', itemIndex),
		// Include transcript (add-on) (includeTranscript)
		includeTranscript: context.getNodeParameter('includeTranscript', itemIndex),
		// Transcript language (transcriptLanguage)
		...getOptionalParam(context, 'transcriptLanguage', itemIndex),
		// Comments per video (commentsPerPost)
		...getOptionalNumberParam(context, 'commentsPerPost', itemIndex),
		// Replies per comment (maxRepliesPerComment)
		...getOptionalNumberParam(context, 'maxRepliesPerComment', itemIndex),
		// Download videos (add-on) (downloadVideos)
		downloadVideos: context.getNodeParameter('downloadVideos', itemIndex),
		// Download covers (add-on) (downloadCovers)
		downloadCovers: context.getNodeParameter('downloadCovers', itemIndex),
		// Media key-value store name (mediaKvStoreName)
		...getOptionalParam(context, 'mediaKvStoreName', itemIndex),
		// Exclude pinned posts (excludePinnedPosts)
		excludePinnedPosts: context.getNodeParameter('excludePinnedPosts', itemIndex),
		// Published after (oldestPostDateUnified)
		...getOptionalParam(context, 'oldestPostDateUnified', itemIndex),
		// Published before (newestPostDate)
		...getOptionalParam(context, 'newestPostDate', itemIndex),
		// Minimum likes (leastDiggs)
		...getOptionalNumberParam(context, 'leastDiggs', itemIndex),
		// Maximum likes (mostDiggs)
		...getOptionalNumberParam(context, 'mostDiggs', itemIndex),
		// Only AI-generated (onlyAiGenerated)
		onlyAiGenerated: context.getNodeParameter('onlyAiGenerated', itemIndex),
		// Max scanned items (maxScanItems)
		...getOptionalNumberParam(context, 'maxScanItems', itemIndex),
		// Search type (searchType)
		...getOptionalParam(context, 'searchType', itemIndex),
		// Follower range (followerRange)
		...getOptionalParam(context, 'followerRange', itemIndex),
		// Profile type (profileType)
		...getOptionalParam(context, 'profileType', itemIndex),
		// Search field (searchField)
		...getOptionalParam(context, 'searchField', itemIndex),
		// Include error items (includeErrorItems)
		includeErrorItems: context.getNodeParameter('includeErrorItems', itemIndex),
		// Proxy URL (proxyUrl)
		...getOptionalParam(context, 'proxyUrl', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Start URLs",
    "name": "startUrls",
    "description": "Paste the TikTok URLs, and get the results immediately. Video, User, Search, User search, Tag, Music and Place are supported.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "https://www.tiktok.com/@billieeilish/video/7050551461734042926"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Maximum number of items on output",
    "name": "maxItems",
    "description": "Maximum number of items that you want as output. Min: 20. Default: 200",
    "required": false,
    "default": 20,
    "type": "number",
    "typeOptions": {}
  },
  {
    "displayName": "Search Keywords",
    "name": "keywords",
    "description": "Search keywords/terms you want to search from TikTok.",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "Artificial Intelligence"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Date Range (Only works in Search)",
    "name": "dateRange",
    "description": "Date range for search. It uses the standard date filtering of TikTok search.",
    "required": false,
    "default": "DEFAULT",
    "type": "options",
    "options": [
      {
        "name": "Default",
        "value": "DEFAULT"
      },
      {
        "name": "All Time",
        "value": "ALL_TIME"
      },
      {
        "name": "Yesterday",
        "value": "YESTERDAY"
      },
      {
        "name": "This Week",
        "value": "WEEK"
      },
      {
        "name": "This Month",
        "value": "MONTH"
      },
      {
        "name": "Last Three Months",
        "value": "THREE_MONTH"
      },
      {
        "name": "Last Six Months",
        "value": "SIX_MONTH"
      }
    ]
  },
  {
    "displayName": "Location / Region",
    "name": "location",
    "description": "Enables the actor to retrieve the results from that specific region/location, given by an ISO 3166-1 alpha-2 country code.",
    "required": false,
    "default": "US",
    "type": "options",
    "options": [
      {
        "name": "Afghanistan",
        "value": "AF"
      },
      {
        "name": "Albania",
        "value": "AL"
      },
      {
        "name": "Algeria",
        "value": "DZ"
      },
      {
        "name": "American Samoa",
        "value": "AS"
      },
      {
        "name": "Andorra",
        "value": "AD"
      },
      {
        "name": "Angola",
        "value": "AO"
      },
      {
        "name": "Anguilla",
        "value": "AI"
      },
      {
        "name": "Antarctica",
        "value": "AQ"
      },
      {
        "name": "Antigua and Barbuda",
        "value": "AG"
      },
      {
        "name": "Argentina",
        "value": "AR"
      },
      {
        "name": "Armenia",
        "value": "AM"
      },
      {
        "name": "Aruba",
        "value": "AW"
      },
      {
        "name": "Australia",
        "value": "AU"
      },
      {
        "name": "Austria",
        "value": "AT"
      },
      {
        "name": "Azerbaijan",
        "value": "AZ"
      },
      {
        "name": "Bahamas (the)",
        "value": "BS"
      },
      {
        "name": "Bahrain",
        "value": "BH"
      },
      {
        "name": "Bangladesh",
        "value": "BD"
      },
      {
        "name": "Barbados",
        "value": "BB"
      },
      {
        "name": "Belarus",
        "value": "BY"
      },
      {
        "name": "Belgium",
        "value": "BE"
      },
      {
        "name": "Belize",
        "value": "BZ"
      },
      {
        "name": "Benin",
        "value": "BJ"
      },
      {
        "name": "Bermuda",
        "value": "BM"
      },
      {
        "name": "Bhutan",
        "value": "BT"
      },
      {
        "name": "Bolivia (Plurinational State of)",
        "value": "BO"
      },
      {
        "name": "Bonaire, Sint Eustatius and Saba",
        "value": "BQ"
      },
      {
        "name": "Bosnia and Herzegovina",
        "value": "BA"
      },
      {
        "name": "Botswana",
        "value": "BW"
      },
      {
        "name": "Bouvet Island",
        "value": "BV"
      },
      {
        "name": "Brazil",
        "value": "BR"
      },
      {
        "name": "British Indian Ocean Territory (the)",
        "value": "IO"
      },
      {
        "name": "Brunei Darussalam",
        "value": "BN"
      },
      {
        "name": "Bulgaria",
        "value": "BG"
      },
      {
        "name": "Burkina Faso",
        "value": "BF"
      },
      {
        "name": "Burundi",
        "value": "BI"
      },
      {
        "name": "Cabo Verde",
        "value": "CV"
      },
      {
        "name": "Cambodia",
        "value": "KH"
      },
      {
        "name": "Cameroon",
        "value": "CM"
      },
      {
        "name": "Canada",
        "value": "CA"
      },
      {
        "name": "Cayman Islands (the)",
        "value": "KY"
      },
      {
        "name": "Central African Republic (the)",
        "value": "CF"
      },
      {
        "name": "Chad",
        "value": "TD"
      },
      {
        "name": "Chile",
        "value": "CL"
      },
      {
        "name": "China",
        "value": "CN"
      },
      {
        "name": "Christmas Island",
        "value": "CX"
      },
      {
        "name": "Cocos (Keeling) Islands (the)",
        "value": "CC"
      },
      {
        "name": "Colombia",
        "value": "CO"
      },
      {
        "name": "Comoros (the)",
        "value": "KM"
      },
      {
        "name": "Congo (the Democratic Republic of the)",
        "value": "CD"
      },
      {
        "name": "Congo (the)",
        "value": "CG"
      },
      {
        "name": "Cook Islands (the)",
        "value": "CK"
      },
      {
        "name": "Costa Rica",
        "value": "CR"
      },
      {
        "name": "Croatia",
        "value": "HR"
      },
      {
        "name": "Cuba",
        "value": "CU"
      },
      {
        "name": "Curaçao",
        "value": "CW"
      },
      {
        "name": "Cyprus",
        "value": "CY"
      },
      {
        "name": "Czechia",
        "value": "CZ"
      },
      {
        "name": "Côte d'Ivoire",
        "value": "CI"
      },
      {
        "name": "Denmark",
        "value": "DK"
      },
      {
        "name": "Djibouti",
        "value": "DJ"
      },
      {
        "name": "Dominica",
        "value": "DM"
      },
      {
        "name": "Dominican Republic (the)",
        "value": "DO"
      },
      {
        "name": "Ecuador",
        "value": "EC"
      },
      {
        "name": "Egypt",
        "value": "EG"
      },
      {
        "name": "El Salvador",
        "value": "SV"
      },
      {
        "name": "Equatorial Guinea",
        "value": "GQ"
      },
      {
        "name": "Eritrea",
        "value": "ER"
      },
      {
        "name": "Estonia",
        "value": "EE"
      },
      {
        "name": "Eswatini",
        "value": "SZ"
      },
      {
        "name": "Ethiopia",
        "value": "ET"
      },
      {
        "name": "Falkland Islands (the) [Malvinas]",
        "value": "FK"
      },
      {
        "name": "Faroe Islands (the)",
        "value": "FO"
      },
      {
        "name": "Fiji",
        "value": "FJ"
      },
      {
        "name": "Finland",
        "value": "FI"
      },
      {
        "name": "France",
        "value": "FR"
      },
      {
        "name": "French Guiana",
        "value": "GF"
      },
      {
        "name": "French Polynesia",
        "value": "PF"
      },
      {
        "name": "French Southern Territories (the)",
        "value": "TF"
      },
      {
        "name": "Gabon",
        "value": "GA"
      },
      {
        "name": "Gambia (the)",
        "value": "GM"
      },
      {
        "name": "Georgia",
        "value": "GE"
      },
      {
        "name": "Germany",
        "value": "DE"
      },
      {
        "name": "Ghana",
        "value": "GH"
      },
      {
        "name": "Gibraltar",
        "value": "GI"
      },
      {
        "name": "Greece",
        "value": "GR"
      },
      {
        "name": "Greenland",
        "value": "GL"
      },
      {
        "name": "Grenada",
        "value": "GD"
      },
      {
        "name": "Guadeloupe",
        "value": "GP"
      },
      {
        "name": "Guam",
        "value": "GU"
      },
      {
        "name": "Guatemala",
        "value": "GT"
      },
      {
        "name": "Guernsey",
        "value": "GG"
      },
      {
        "name": "Guinea",
        "value": "GN"
      },
      {
        "name": "Guinea-Bissau",
        "value": "GW"
      },
      {
        "name": "Guyana",
        "value": "GY"
      },
      {
        "name": "Haiti",
        "value": "HT"
      },
      {
        "name": "Heard Island and McDonald Islands",
        "value": "HM"
      },
      {
        "name": "Holy See (the)",
        "value": "VA"
      },
      {
        "name": "Honduras",
        "value": "HN"
      },
      {
        "name": "Hong Kong",
        "value": "HK"
      },
      {
        "name": "Hungary",
        "value": "HU"
      },
      {
        "name": "Iceland",
        "value": "IS"
      },
      {
        "name": "India",
        "value": "IN"
      },
      {
        "name": "Indonesia",
        "value": "ID"
      },
      {
        "name": "Iran (Islamic Republic of)",
        "value": "IR"
      },
      {
        "name": "Iraq",
        "value": "IQ"
      },
      {
        "name": "Ireland",
        "value": "IE"
      },
      {
        "name": "Isle of Man",
        "value": "IM"
      },
      {
        "name": "Israel",
        "value": "IL"
      },
      {
        "name": "Italy",
        "value": "IT"
      },
      {
        "name": "Jamaica",
        "value": "JM"
      },
      {
        "name": "Japan",
        "value": "JP"
      },
      {
        "name": "Jersey",
        "value": "JE"
      },
      {
        "name": "Jordan",
        "value": "JO"
      },
      {
        "name": "Kazakhstan",
        "value": "KZ"
      },
      {
        "name": "Kenya",
        "value": "KE"
      },
      {
        "name": "Kiribati",
        "value": "KI"
      },
      {
        "name": "Korea (the Democratic People's Republic of)",
        "value": "KP"
      },
      {
        "name": "Korea (the Republic of)",
        "value": "KR"
      },
      {
        "name": "Kuwait",
        "value": "KW"
      },
      {
        "name": "Kyrgyzstan",
        "value": "KG"
      },
      {
        "name": "Lao People's Democratic Republic (the)",
        "value": "LA"
      },
      {
        "name": "Latvia",
        "value": "LV"
      },
      {
        "name": "Lebanon",
        "value": "LB"
      },
      {
        "name": "Lesotho",
        "value": "LS"
      },
      {
        "name": "Liberia",
        "value": "LR"
      },
      {
        "name": "Libya",
        "value": "LY"
      },
      {
        "name": "Liechtenstein",
        "value": "LI"
      },
      {
        "name": "Lithuania",
        "value": "LT"
      },
      {
        "name": "Luxembourg",
        "value": "LU"
      },
      {
        "name": "Macao",
        "value": "MO"
      },
      {
        "name": "Madagascar",
        "value": "MG"
      },
      {
        "name": "Malawi",
        "value": "MW"
      },
      {
        "name": "Malaysia",
        "value": "MY"
      },
      {
        "name": "Maldives",
        "value": "MV"
      },
      {
        "name": "Mali",
        "value": "ML"
      },
      {
        "name": "Malta",
        "value": "MT"
      },
      {
        "name": "Marshall Islands (the)",
        "value": "MH"
      },
      {
        "name": "Martinique",
        "value": "MQ"
      },
      {
        "name": "Mauritania",
        "value": "MR"
      },
      {
        "name": "Mauritius",
        "value": "MU"
      },
      {
        "name": "Mayotte",
        "value": "YT"
      },
      {
        "name": "Mexico",
        "value": "MX"
      },
      {
        "name": "Micronesia (Federated States of)",
        "value": "FM"
      },
      {
        "name": "Moldova (the Republic of)",
        "value": "MD"
      },
      {
        "name": "Monaco",
        "value": "MC"
      },
      {
        "name": "Mongolia",
        "value": "MN"
      },
      {
        "name": "Montenegro",
        "value": "ME"
      },
      {
        "name": "Montserrat",
        "value": "MS"
      },
      {
        "name": "Morocco",
        "value": "MA"
      },
      {
        "name": "Mozambique",
        "value": "MZ"
      },
      {
        "name": "Myanmar",
        "value": "MM"
      },
      {
        "name": "Namibia",
        "value": "NA"
      },
      {
        "name": "Nauru",
        "value": "NR"
      },
      {
        "name": "Nepal",
        "value": "NP"
      },
      {
        "name": "Netherlands (the)",
        "value": "NL"
      },
      {
        "name": "New Caledonia",
        "value": "NC"
      },
      {
        "name": "New Zealand",
        "value": "NZ"
      },
      {
        "name": "Nicaragua",
        "value": "NI"
      },
      {
        "name": "Niger (the)",
        "value": "NE"
      },
      {
        "name": "Nigeria",
        "value": "NG"
      },
      {
        "name": "Niue",
        "value": "NU"
      },
      {
        "name": "Norfolk Island",
        "value": "NF"
      },
      {
        "name": "Northern Mariana Islands (the)",
        "value": "MP"
      },
      {
        "name": "Norway",
        "value": "NO"
      },
      {
        "name": "Oman",
        "value": "OM"
      },
      {
        "name": "Pakistan",
        "value": "PK"
      },
      {
        "name": "Palau",
        "value": "PW"
      },
      {
        "name": "Palestine, State of",
        "value": "PS"
      },
      {
        "name": "Panama",
        "value": "PA"
      },
      {
        "name": "Papua New Guinea",
        "value": "PG"
      },
      {
        "name": "Paraguay",
        "value": "PY"
      },
      {
        "name": "Peru",
        "value": "PE"
      },
      {
        "name": "Philippines (the)",
        "value": "PH"
      },
      {
        "name": "Pitcairn",
        "value": "PN"
      },
      {
        "name": "Poland",
        "value": "PL"
      },
      {
        "name": "Portugal",
        "value": "PT"
      },
      {
        "name": "Puerto Rico",
        "value": "PR"
      },
      {
        "name": "Qatar",
        "value": "QA"
      },
      {
        "name": "Republic of North Macedonia",
        "value": "MK"
      },
      {
        "name": "Romania",
        "value": "RO"
      },
      {
        "name": "Russian Federation (the)",
        "value": "RU"
      },
      {
        "name": "Rwanda",
        "value": "RW"
      },
      {
        "name": "Réunion",
        "value": "RE"
      },
      {
        "name": "Saint Barthélemy",
        "value": "BL"
      },
      {
        "name": "Saint Helena, Ascension and Tristan da Cunha",
        "value": "SH"
      },
      {
        "name": "Saint Kitts and Nevis",
        "value": "KN"
      },
      {
        "name": "Saint Lucia",
        "value": "LC"
      },
      {
        "name": "Saint Martin (French part)",
        "value": "MF"
      },
      {
        "name": "Saint Pierre and Miquelon",
        "value": "PM"
      },
      {
        "name": "Saint Vincent and the Grenadines",
        "value": "VC"
      },
      {
        "name": "Samoa",
        "value": "WS"
      },
      {
        "name": "San Marino",
        "value": "SM"
      },
      {
        "name": "Sao Tome and Principe",
        "value": "ST"
      },
      {
        "name": "Saudi Arabia",
        "value": "SA"
      },
      {
        "name": "Senegal",
        "value": "SN"
      },
      {
        "name": "Serbia",
        "value": "RS"
      },
      {
        "name": "Seychelles",
        "value": "SC"
      },
      {
        "name": "Sierra Leone",
        "value": "SL"
      },
      {
        "name": "Singapore",
        "value": "SG"
      },
      {
        "name": "Sint Maarten (Dutch part)",
        "value": "SX"
      },
      {
        "name": "Slovakia",
        "value": "SK"
      },
      {
        "name": "Slovenia",
        "value": "SI"
      },
      {
        "name": "Solomon Islands",
        "value": "SB"
      },
      {
        "name": "Somalia",
        "value": "SO"
      },
      {
        "name": "South Africa",
        "value": "ZA"
      },
      {
        "name": "South Georgia and the South Sandwich Islands",
        "value": "GS"
      },
      {
        "name": "South Sudan",
        "value": "SS"
      },
      {
        "name": "Spain",
        "value": "ES"
      },
      {
        "name": "Sri Lanka",
        "value": "LK"
      },
      {
        "name": "Sudan (the)",
        "value": "SD"
      },
      {
        "name": "Suriname",
        "value": "SR"
      },
      {
        "name": "Svalbard and Jan Mayen",
        "value": "SJ"
      },
      {
        "name": "Sweden",
        "value": "SE"
      },
      {
        "name": "Switzerland",
        "value": "CH"
      },
      {
        "name": "Syrian Arab Republic",
        "value": "SY"
      },
      {
        "name": "Taiwan (Province of China)",
        "value": "TW"
      },
      {
        "name": "Tajikistan",
        "value": "TJ"
      },
      {
        "name": "Tanzania, United Republic of",
        "value": "TZ"
      },
      {
        "name": "Thailand",
        "value": "TH"
      },
      {
        "name": "Timor-Leste",
        "value": "TL"
      },
      {
        "name": "Togo",
        "value": "TG"
      },
      {
        "name": "Tokelau",
        "value": "TK"
      },
      {
        "name": "Tonga",
        "value": "TO"
      },
      {
        "name": "Trinidad and Tobago",
        "value": "TT"
      },
      {
        "name": "Tunisia",
        "value": "TN"
      },
      {
        "name": "Turkey",
        "value": "TR"
      },
      {
        "name": "Turkmenistan",
        "value": "TM"
      },
      {
        "name": "Turks and Caicos Islands (the)",
        "value": "TC"
      },
      {
        "name": "Tuvalu",
        "value": "TV"
      },
      {
        "name": "Uganda",
        "value": "UG"
      },
      {
        "name": "Ukraine",
        "value": "UA"
      },
      {
        "name": "United Arab Emirates (the)",
        "value": "AE"
      },
      {
        "name": "United Kingdom of Great Britain and Northern Ireland (the)",
        "value": "GB"
      },
      {
        "name": "United States Minor Outlying Islands (the)",
        "value": "UM"
      },
      {
        "name": "United States of America (the)",
        "value": "US"
      },
      {
        "name": "Uruguay",
        "value": "UY"
      },
      {
        "name": "Uzbekistan",
        "value": "UZ"
      },
      {
        "name": "Vanuatu",
        "value": "VU"
      },
      {
        "name": "Venezuela (Bolivarian Republic of)",
        "value": "VE"
      },
      {
        "name": "Viet Nam",
        "value": "VN"
      },
      {
        "name": "Virgin Islands (British)",
        "value": "VG"
      },
      {
        "name": "Virgin Islands (U.S.)",
        "value": "VI"
      },
      {
        "name": "Wallis and Futuna",
        "value": "WF"
      },
      {
        "name": "Western Sahara",
        "value": "EH"
      },
      {
        "name": "Yemen",
        "value": "YE"
      },
      {
        "name": "Zambia",
        "value": "ZM"
      },
      {
        "name": "Zimbabwe",
        "value": "ZW"
      },
      {
        "name": "Åland Islands",
        "value": "AX"
      }
    ]
  },
  {
    "displayName": "Sort Type",
    "name": "sortType",
    "description": "Sort type for search.",
    "required": false,
    "default": "DEFAULT",
    "type": "options",
    "options": [
      {
        "name": "DEFAULT",
        "value": "DEFAULT"
      },
      {
        "name": "Relevance",
        "value": "RELEVANCE"
      },
      {
        "name": "Most Liked",
        "value": "MOST_LIKED"
      },
      {
        "name": "Most Recent",
        "value": "MOST_RECENT"
      }
    ]
  },
  {
    "displayName": "Custom map function",
    "name": "customMapFunction",
    "description": "Function that takes each of the objects as argument and returns data that will be mapped by the function itself. This function is not intended for filtering, please don't use it for filtering purposes or you will get banned automatically.",
    "required": false,
    "default": "",
    "placeholder": "(object) => { return {...object} }",
    "type": "string",
    "typeOptions": {
      "rows": 5
    }
  },
  {
    "displayName": "Include Search Keywords",
    "name": "includeSearchKeywords",
    "description": "If selected, a field will be added to each video with the search keyword that was used to find it.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Output format",
    "name": "outputFormat",
    "description": "raw: full TikTok object. clean: flat object with computed metrics (engagement rate, views per hour, save-to-like ratio). ai: smallest, made for LLMs. customMapFunction receives the formatted item.",
    "required": false,
    "default": "raw",
    "type": "options",
    "options": [
      {
        "name": "Raw",
        "value": "raw"
      },
      {
        "name": "Clean",
        "value": "clean"
      },
      {
        "name": "AI (compact)",
        "value": "ai"
      }
    ]
  },
  {
    "displayName": "Include transcript (add-on)",
    "name": "includeTranscript",
    "description": "Adds transcriptText, transcriptLanguage and transcriptSegments from the native TikTok captions. Charged only for videos that have captions.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Transcript language",
    "name": "transcriptLanguage",
    "description": "Preferred caption language code, e.g. en. Falls back to the original captions.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "Comments per video",
    "name": "commentsPerPost",
    "description": "Adds a comments array to each video. Every comment and reply is charged as one result.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0,
      "maxValue": 500
    }
  },
  {
    "displayName": "Replies per comment",
    "name": "maxRepliesPerComment",
    "description": "Adds replies to each comment. Needs commentsPerPost.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0,
      "maxValue": 50
    }
  },
  {
    "displayName": "Download videos (add-on)",
    "name": "downloadVideos",
    "description": "Saves the MP4 without watermark to a key-value store and adds its URL to media.videoUrl.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Download covers (add-on)",
    "name": "downloadCovers",
    "description": "Saves the cover image to a key-value store and adds its URL to media.coverUrl.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Media key-value store name",
    "name": "mediaKvStoreName",
    "description": "Named key-value store for downloaded files. Empty: the default store of the run, which Apify deletes after the retention period.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "Exclude pinned posts",
    "name": "excludePinnedPosts",
    "description": "Skip pinned posts on profiles.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Published after",
    "name": "oldestPostDateUnified",
    "description": "YYYY-MM-DD, ISO date-time, or a number of days (1 = today, UTC).",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "Published before",
    "name": "newestPostDate",
    "description": "YYYY-MM-DD (inclusive, UTC), ISO date-time, or a number of days.",
    "required": false,
    "default": "",
    "type": "string"
  },
  {
    "displayName": "Minimum likes",
    "name": "leastDiggs",
    "description": "Keep videos with at least this many likes.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Maximum likes",
    "name": "mostDiggs",
    "description": "Keep videos with fewer likes than this number.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 0
    }
  },
  {
    "displayName": "Only AI-generated",
    "name": "onlyAiGenerated",
    "description": "Keep videos labeled by TikTok as AI-generated.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max scanned items",
    "name": "maxScanItems",
    "description": "With filters, stop after scanning this many items per URL or keyword. Default: 5 x maxItems, at least 300.",
    "required": false,
    "default": 0,
    "type": "number",
    "typeOptions": {
      "minValue": 1
    }
  },
  {
    "displayName": "Search type",
    "name": "searchType",
    "description": "What the keywords search for.",
    "required": false,
    "default": "",
    "type": "options",
    "options": [
      {
        "name": "Videos",
        "value": "video"
      },
      {
        "name": "Users",
        "value": "user"
      }
    ]
  },
  {
    "displayName": "Follower range",
    "name": "followerRange",
    "description": "User search only.",
    "required": false,
    "default": "DEFAULT",
    "type": "options",
    "options": [
      {
        "name": "Default",
        "value": "DEFAULT"
      },
      {
        "name": "0 - 1K",
        "value": "TO_1K"
      },
      {
        "name": "1K - 10K",
        "value": "TO_10K"
      },
      {
        "name": "10K - 100K",
        "value": "TO_100K"
      },
      {
        "name": "Over 100K",
        "value": "OVER_100K"
      }
    ]
  },
  {
    "displayName": "Profile type",
    "name": "profileType",
    "description": "User search only.",
    "required": false,
    "default": "DEFAULT",
    "type": "options",
    "options": [
      {
        "name": "Default",
        "value": "DEFAULT"
      },
      {
        "name": "Verified",
        "value": "VERIFIED"
      }
    ]
  },
  {
    "displayName": "Search field",
    "name": "searchField",
    "description": "User search only.",
    "required": false,
    "default": "DEFAULT",
    "type": "options",
    "options": [
      {
        "name": "Default",
        "value": "DEFAULT"
      },
      {
        "name": "Username",
        "value": "USERNAME"
      }
    ]
  },
  {
    "displayName": "Include error items",
    "name": "includeErrorItems",
    "description": "Also push failed inputs to the dataset as { isError, errorCode, errorMessage, inputType, input }. Not charged. They are always saved in the ERRORS record.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Proxy URL",
    "name": "proxyUrl",
    "description": "Optional. Use it when TikTok only shows content to visitors from a specific country (e.g. trending videos from the home page URL for some regions, or region-restricted videos). Format: http://username:password@host:port (http, https, socks4 or socks5). Supported providers: Bright Data, Oxylabs, Decodo (Smartproxy), IPRoyal, Webshare, SOAX. Set the proxy country to match the target region.",
    "required": false,
    "default": "",
    "type": "string"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
