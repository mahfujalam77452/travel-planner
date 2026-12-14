type Condition = [description: string, descriptionBn: string, icon: string];

const CODES: Record<number, Condition> = {
  0: ['Clear Sky', 'আকাশ পরিষ্কার', 'clear-sky'],
  1: ['Mainly Clear', 'প্রধানত পরিষ্কার', 'mainly-clear'],
  2: ['Partly Cloudy', 'আংশিক মেঘলা', 'partly-cloudy'],
  3: ['Overcast', 'মেঘাচ্ছন্ন', 'overcast'],
  45: ['Fog', 'কুয়াশা', 'fog'],
  48: ['Rime Fog', 'ঘন কুয়াশা', 'fog'],
  51: ['Light Drizzle', 'হালকা গুঁড়ি গুঁড়ি বৃষ্টি', 'drizzle'],
  53: ['Drizzle', 'গুঁড়ি গুঁড়ি বৃষ্টি', 'drizzle'],
  55: ['Dense Drizzle', 'ঘন গুঁড়ি গুঁড়ি বৃষ্টি', 'drizzle'],
  56: ['Freezing Drizzle', 'হিমশীতল গুঁড়ি বৃষ্টি', 'drizzle'],
  57: ['Dense Freezing Drizzle', 'ঘন হিমশীতল গুঁড়ি বৃষ্টি', 'drizzle'],
  61: ['Light Rain', 'হালকা বৃষ্টি', 'rain'],
  63: ['Rain', 'বৃষ্টি', 'rain'],
  65: ['Heavy Rain', 'ভারী বৃষ্টি', 'heavy-rain'],
  66: ['Freezing Rain', 'হিমশীতল বৃষ্টি', 'rain'],
  67: ['Heavy Freezing Rain', 'ভারী হিমশীতল বৃষ্টি', 'heavy-rain'],
  71: ['Light Snow', 'হালকা তুষারপাত', 'snow'],
  73: ['Snow', 'তুষারপাত', 'snow'],
  75: ['Heavy Snow', 'ভারী তুষারপাত', 'snow'],
  77: ['Snow Grains', 'তুষারকণা', 'snow'],
  80: ['Light Rain Showers', 'হালকা বৃষ্টির ঝাপটা', 'showers'],
  81: ['Rain Showers', 'বৃষ্টির ঝাপটা', 'showers'],
  82: ['Violent Rain Showers', 'প্রবল বৃষ্টির ঝাপটা', 'showers'],
  85: ['Light Snow Showers', 'হালকা তুষার ঝাপটা', 'snow'],
  86: ['Heavy Snow Showers', 'ভারী তুষার ঝাপটা', 'snow'],
  95: ['Thunderstorm', 'বজ্রঝড়', 'thunderstorm'],
  96: ['Thunderstorm with Hail', 'শিলাসহ বজ্রঝড়', 'thunderstorm'],
  99: ['Severe Thunderstorm with Hail', 'ভারী শিলাসহ বজ্রঝড়', 'thunderstorm'],
};

export function describeCode(code: number) {
  const [description, descriptionBn, icon] = CODES[code] ?? ['Unknown', 'অজানা', 'unknown'];
  return { code, description, descriptionBn, icon };
}