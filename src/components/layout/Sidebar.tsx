'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LuLayoutGrid, LuShoppingCart, LuTruck, LuMessageSquare,
  LuFileCheck, LuCalendarClock, LuChartBar, LuSettings,
  LuCircle, LuMoon, LuChevronDown, LuMenu, LuX
} from 'react-icons/lu';

const navSections = [
  {
    title: 'Overview',
    items: [
      { href: '/dashboard', icon: LuLayoutGrid, label: 'Dashboard' },
      { href: '/shop', icon: LuShoppingCart, label: 'Shop' },
      {
        label: 'Delivery',
        icon: LuTruck,
        dropdown: true,
        basePath: '/dashboard/delivery',
        subItems: [
          { href: '/dashboard/delivery/pending', icon: LuCircle, label: 'Pending', iconClassName: 'w-3 h-3' },
          { href: '/dashboard/delivery/shipped', icon: LuCircle, label: 'Shipped', iconClassName: 'w-3 h-3' },
          { href: '/dashboard/delivery/history', icon: LuCircle, label: 'History', iconClassName: 'w-3 h-3' },
        ]
      },
    ],
  },
  {
    title: 'Customers',
    items: [
      { href: '/dashboard/comments', icon: LuMessageSquare, label: 'Comments' },
      { href: '/dashboard/released', icon: LuFileCheck, label: 'Released' },
      { href: '/dashboard/scheduled', icon: LuCalendarClock, label: 'Scheduled' },
      { href: '/dashboard/income', icon: LuChartBar, label: 'Income' },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { href: '/dashboard/settings', icon: LuSettings, label: 'Settings' },
      { href: '/dashboard/help', icon: LuCircle, label: 'Help Center' },
    ],
  },
];

// --- COMPONENT MODIFICATION ---
// Added 'iconClassName' prop for flexible icon styling
const NavItem = ({ href, icon: Icon, label, active, dropdown, iconClassName }: any) => (
  <Link
    href={href}
    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200
      ${active ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-600 hover:bg-gray-100'}
    `}
  >
    {/* Use default 'w-5 h-5' or the provided class */}
    <Icon className={iconClassName || 'w-5 h-5'} />
    <span>{label}</span>
    {dropdown && <LuChevronDown className="ml-auto h-4 w-4" />}
  </Link>
);

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  
  // --- STATE ADDITION ---
  // 1. Add state to track the open dropdown
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // 2. Add handler to toggle the dropdown
  const handleDropdownToggle = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <>
      {/* Toggle button (mobile) */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 bg-white shadow-md p-2 rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <LuX className="h-6 w-6" /> : <LuMenu className="h-6 w-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-lg transform transition-transform duration-300 z-40
          flex flex-col p-6 w-64
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:rounded-3xl lg:my-3 lg:ml-3 lg:w-64 lg:h-[calc(100vh-1.5rem)]
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <Image src="/globe.svg" alt="Logo" width={32} height={32} />
          <span className="text-xl font-bold text-gray-800">Gridlines UI</span>
        </div>

        <div className="flex-1 overflow-y-auto">
          {navSections.map((section, idx) => (
            <nav key={idx} className="mb-6">
              <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase">{section.title}</h3>
              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li key={i}>
                    {item.dropdown ? (
                      // 3. This item IS a dropdown
                      <>
                        <button
                          onClick={() => handleDropdownToggle(item.label)}
                          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 w-full text-left
                            ${pathname.startsWith(item.basePath) // Check if a sub-item is active
                              ? 'bg-blue-100 text-blue-700 font-semibold' 
                              : 'text-gray-600 hover:bg-gray-100'}
                          `}
                        >
                          <item.icon className="w-5 h-5" />
                          <span>{item.label}</span>
                          <LuChevronDown
                            className={`ml-auto h-4 w-4 transition-transform ${
                              openDropdown === item.label ? 'rotate-180' : '' // Rotate chevron
                            }`}
                          />
                        </button>
                        {/* 4. Conditionally render sub-items */}
                        {openDropdown === item.label && (
                          <ul className="pl-6 space-y-1 mt-1">
                            {item.subItems.map((subItem, subIdx) => (
                              <li key={subIdx}>
                                <NavItem
                                  href={subItem.href}
                                  icon={subItem.icon}
                                  label={subItem.label}
                                  active={pathname === subItem.href}
                                  iconClassName={subItem.iconClassName} // Pass the custom class
                                />
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      // 5. This item is a regular link
                      <NavItem
                        {...item}
                        active={pathname === item.href}
                      />
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-auto bg-gray-100 p-4 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3 text-gray-700">
            <LuMoon className="w-5 h-5" />
            <span>Dark Mode</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            {/* <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full 
              after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full 
              after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600">
            </div> */}
          </label>
        </div>
      </aside>

      {/* Overlay (mobile) */}
      {isOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setIsOpen(false)} />}
    </>
  );
}