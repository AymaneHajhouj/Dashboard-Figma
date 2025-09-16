export const filtersMeta = {
    areas: ["Content", "Tech", "Design", "SEO"],
    categories: ["Text-alt", "Link", "Contrast", "Form", "ARIA"],
    severities: ["Critical", "High", "Medium", "Low"],
    members: ["Yassine", "Ayoub", "Youssef", "Khadija"],
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const issues = Array.from({ length: 42 }).map((_, i) => {
    const severity = pick(["Critical", "High", "Medium", "Low"]);
    return {
    id: i + 1,
    name: `Issue Name ${i + 1}`,
    help: pick(["Alt text", "Link text", "Contrast", "ARIA test", "Multi-lang"]),
    category: pick(filtersMeta.categories),
    area: pick(filtersMeta.areas),
    severity,
    wcag: pick(["2.1.1", "1.4.3", "2.5.3", "3.3.2", "4.1.2"]),
    tool: "auditbot",
    member: pick(filtersMeta.members),
    total: Math.floor(Math.random() * 100),
    assigned: Math.floor(Math.random() * 10),
    };
});
