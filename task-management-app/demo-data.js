// Demo Data untuk Testing
// Copy dan paste code ini ke Console Browser (F12) untuk menambah data demo

const demoTasks = [
  {
    id: crypto.randomUUID(),
    title: "Selesaikan UAS Pemrograman Front End",
    description: "Membuat aplikasi Task Management dengan React + TypeScript. Implement CRUD operations dan responsive design.",
    status: "in-progress",
    priority: "high",
    deadline: "2026-02-15T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Belajar TypeScript Dasar",
    description: "Pelajari interface, types, generics, dan best practices dalam TypeScript untuk project development.",
    status: "done",
    priority: "medium",
    deadline: "2026-01-20T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Setup Development Environment",
    description: "Install Node.js, VS Code, Git, dan configure extensions untuk optimal development workflow.",
    status: "done",
    priority: "high",
    deadline: "2026-01-10T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Dokumentasi Project",
    description: "Buat README.md lengkap dengan cara instalasi, penggunaan, dan penjelasan fitur untuk submission UAS.",
    status: "in-progress",
    priority: "medium",
    deadline: "2026-02-14T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Testing di Multiple Browsers",
    description: "Test aplikasi di Chrome, Firefox, Safari, dan Edge untuk memastikan cross-browser compatibility.",
    status: "todo",
    priority: "low",
    deadline: "2026-02-13T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Implementasi Dark Mode",
    description: "Tambahkan fitur dark mode toggle dengan localStorage persistence untuk better user experience.",
    status: "done",
    priority: "low",
    deadline: "2026-01-25T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Code Review dan Refactoring",
    description: "Review semua code, remove unused imports, optimize performance, dan ensure code quality standards.",
    status: "todo",
    priority: "medium",
    deadline: "2026-02-12T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    title: "Prepare Presentation",
    description: "Buat slides presentasi untuk demo aplikasi ke dosen, highlight fitur-fitur utama dan technical implementation.",
    status: "todo",
    priority: "high",
    deadline: "2026-02-14T00:00:00.000Z",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Save to localStorage
localStorage.setItem('task-management-data', JSON.stringify(demoTasks));

console.log('✅ Demo data berhasil ditambahkan!');
console.log('📊 Total tasks:', demoTasks.length);
console.log('🔄 Refresh halaman untuk melihat data demo');
