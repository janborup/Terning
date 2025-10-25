export const DIE_SIDES = [4, 6, 8, 10, 12, 20, 100];

export const DIE_COLORS = [
    { name: 'Red', class: 'bg-red-600', hoverClass: 'hover:bg-red-500', text: 'text-white' },
    { name: 'Blue', class: 'bg-blue-600', hoverClass: 'hover:bg-blue-500', text: 'text-white' },
    { name: 'Green', class: 'bg-green-600', hoverClass: 'hover:bg-green-500', text: 'text-white' },
    { name: 'Yellow', class: 'bg-yellow-500', hoverClass: 'hover:bg-yellow-400', text: 'text-slate-900' },
    { name: 'Purple', class: 'bg-purple-600', hoverClass: 'hover:bg-purple-500', text: 'text-white' },
    { name: 'Slate', class: 'bg-slate-700', hoverClass: 'hover:bg-slate-600', text: 'text-white' },
];

export type DieColor = (typeof DIE_COLORS)[number];
