import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export function Navigation({ onNavigate, activeSection }: NavigationProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const menuItems = [
    { id: 'home', label: 'Home', hasDropdown: false },
    { id: 'literature', label: 'Literature', hasDropdown: false },
    { id: 'grammar', label: 'Grammar', hasDropdown: false },
    {
      id: 'academic',
      label: 'Academic',
      hasDropdown: true,
      items: [
        {
          id: 'paragraph',
          label: 'Paragraph',
          submenu: [
            { id: 'paragraph-descriptive', label: 'Descriptive' },
            { id: 'paragraph-narrative', label: 'Narrative' },
            { id: 'paragraph-expository', label: 'Expository' },
          ],
        },
        {
          id: 'composition',
          label: 'Composition',
          submenu: [
            { id: 'composition-essay', label: 'Essay' },
            { id: 'composition-article', label: 'Article' },
            { id: 'composition-report', label: 'Report' },
          ],
        },
        {
          id: 'dialogue',
          label: 'Dialogue',
          submenu: [
            { id: 'dialogue-formal', label: 'Formal Dialogue' },
            { id: 'dialogue-informal', label: 'Informal Dialogue' },
          ],
        },
        {
          id: 'story',
          label: 'Story',
          submenu: [
            { id: 'story-short', label: 'Short Story' },
            { id: 'story-moral', label: 'Moral Story' },
          ],
        },
        {
          id: 'informal-letter',
          label: 'Informal Letter',
          submenu: [
            { id: 'letter-personal', label: 'Personal Letter' },
            { id: 'letter-friendly', label: 'Friendly Letter' },
          ],
        },
        {
          id: 'formal-letter',
          label: 'Formal Letter',
          submenu: [
            { id: 'letter-business', label: 'Business Letter' },
            { id: 'letter-application', label: 'Application Letter' },
          ],
        },
      ],
    },
    {
      id: 'admission',
      label: 'Admission',
      hasDropdown: true,
      items: [
        { id: 'admission-process', label: 'Admission Process' },
        { id: 'requirements', label: 'Requirements' },
        { id: 'application', label: 'Application Form' },
        { id: 'fee-structure', label: 'Fee Structure' },
      ],
    },
    {
      id: 'board',
      label: 'Board',
      hasDropdown: true,
      items: [
        { id: 'notices', label: 'Notice Board' },
        { id: 'results', label: 'Results' },
        { id: 'announcements', label: 'Announcements' },
      ],
    },
    {
      id: 'account',
      label: 'Account',
      hasDropdown: true,
      items: [
        { id: 'admin', label: 'Admin Dashboard' },
        { id: 'student-login', label: 'Student Login' },
        { id: 'teacher-portal', label: 'Teacher Portal' },
      ],
    },
  ];

  return (
    <nav className="bg-[#4d6d94] shadow-md">
      <div className="max-w-7xl mx-auto px-5">
        <ul className="flex flex-wrap">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className="relative group"
              onMouseEnter={() => setOpenDropdown(item.id)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1 text-white px-5 py-4 font-medium transition-colors hover:bg-cyan-600 ${
                  activeSection === item.id ? 'bg-cyan-600' : ''
                }`}
              >
                {item.label}
                {item.hasDropdown && <ChevronDown size={16} />}
              </button>

              {item.hasDropdown && item.items && (
                <ul
                  className={`absolute top-full left-0 bg-white min-w-[200px] shadow-lg transition-all duration-300 z-50 ${
                    openDropdown === item.id
                      ? 'opacity-100 visible translate-y-0'
                      : 'opacity-0 invisible -translate-y-2'
                  }`}
                >
                  {item.items.map((subItem) => (
                    <li
                      key={subItem.id}
                      className="relative group/sub"
                    >
                      <button
                        onClick={() => onNavigate(subItem.id)}
                        className="block w-full text-left px-5 py-3 text-gray-800 border-b border-gray-100 transition-all hover:bg-cyan-600 hover:text-white hover:pl-6 last:border-b-0"
                      >
                        {subItem.label}
                        {'submenu' in subItem && ' ▸'}
                      </button>

                      {'submenu' in subItem && subItem.submenu && (
                        <ul className="absolute left-full top-0 bg-white min-w-[200px] shadow-lg opacity-0 invisible -translate-x-2 group-hover/sub:opacity-100 group-hover/sub:visible group-hover/sub:translate-x-0 transition-all duration-300">
                          {subItem.submenu.map((subsubItem) => (
                            <li key={subsubItem.id}>
                              <button
                                onClick={() => onNavigate(subsubItem.id)}
                                className="block w-full text-left px-5 py-3 text-gray-800 border-b border-gray-100 transition-all hover:bg-cyan-600 hover:text-white hover:pl-6 last:border-b-0"
                              >
                                {subsubItem.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
