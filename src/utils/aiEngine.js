// Category detection
export const detectCategory = (text) => {
  const t = text.toLowerCase();
  if (/html|css|javascript|react|vue|node|portfolio|responsive|web/.test(t)) return 'Web Development';
  if (/figma|ui|ux|design|poster|wireframe|visual/.test(t)) return 'Design';
  if (/interview|career|job|internship|resume|hiring/.test(t)) return 'Career';
  return 'Community';
};

// Urgency detection
export const detectUrgency = (text) => {
  const t = text.toLowerCase();
  if (/urgent|asap|tomorrow|deadline|tonight|demo day|due today/.test(t)) return 'High';
  if (/soon|this week|few days|by friday/.test(t)) return 'Medium';
  return 'Low';
};

// Tag suggestions
const tagLibrary = ['HTML/CSS','Responsive','Portfolio','JavaScript','React','Figma',
  'Career','Interview Prep','Frontend','Python','Data Analysis','Git/GitHub',
  'Design Review','Poster','UI/UX','Node.js','MongoDB','Express','Debugging'];

export const suggestTags = (text) => {
  const t = text.toLowerCase();
  return tagLibrary.filter(tag => t.includes(tag.toLowerCase()));
};

// AI Summary generator
export const generateSummary = (category, urgency, tags) => {
  const tagStr = tags.length ? tags.slice(0, 3).join(', ') : 'relevant skills';
  return `${category} request with ${urgency.toLowerCase()} urgency. Best suited for members with expertise in ${tagStr}.`;
};

// Onboarding skill suggestions
export const suggestSkillsFromInterests = (input) => {
  const skillMap = {
    design:     { canHelp: ['Figma','UI/UX','Design Review'], needHelp: ['HTML/CSS','React'] },
    javascript: { canHelp: ['Debugging','Code Review','JS'], needHelp: ['Algorithms','System Design'] },
    python:     { canHelp: ['Data Analysis','Scripting'],    needHelp: ['ML','Django'] },
    react:      { canHelp: ['Component Design','Hooks'],     needHelp: ['State Management','Testing'] },
    career:     { canHelp: ['Resume Review','Mock Interviews'], needHelp: ['Networking','LinkedIn'] },
  };
  const t = input.toLowerCase();
  for (const key in skillMap) {
    if (t.includes(key)) return skillMap[key];
  }
  return { canHelp: [], needHelp: [] };
};
