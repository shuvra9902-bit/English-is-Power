import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { FileUpload } from './components/FileUpload';
import { ResourceCard } from './components/ResourceCard';
import { PreviewModal } from './components/PreviewModal';
import { ContentSection, InfoCard } from './components/ContentSection';

interface FileData {
  id: number;
  title: string;
  category: string;
  description?: string;
  fileName: string;
  fileSize: string;
  uploadDate: string;
  fileType: string;
  fileContent?: string;
  fileExtension: string;
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [fileStorage, setFileStorage] = useState<Record<string, FileData[]>>({});
  const [previewResource, setPreviewResource] = useState<FileData | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleUpload = (fileData: FileData) => {
    setFileStorage((prev) => ({
      ...prev,
      [fileData.category]: [...(prev[fileData.category] || []), fileData],
    }));
    alert(`File uploaded successfully to ${fileData.category} folder!`);
  };

  const handleDownload = (id: number) => {
    const file = findFileById(id);
    if (!file) {
      alert('File not found!');
      return;
    }

    if (file.fileContent) {
      const link = document.createElement('a');
      link.href = file.fileContent;
      link.download = file.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert('Downloading: ' + file.fileName);
    }
  };

  const handlePreview = (id: number) => {
    const file = findFileById(id);
    if (file) {
      setPreviewResource(file);
      setIsPreviewOpen(true);
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this file?')) {
      setFileStorage((prev) => {
        const newStorage = { ...prev };
        Object.keys(newStorage).forEach((category) => {
          newStorage[category] = newStorage[category].filter((file) => file.id !== id);
        });
        return newStorage;
      });
      alert('File deleted successfully!');
    }
  };

  const findFileById = (id: number): FileData | null => {
    for (const category in fileStorage) {
      const file = fileStorage[category].find((f) => f.id === id);
      if (file) return file;
    }
    return null;
  };

  const handleSearch = (term: string) => {
    if (term) {
      alert(`Searching for: ${term}\n(In production, this would filter and display matching resources)`);
    }
  };

  const renderResources = (category: string, showCategory = false) => {
    const resources = fileStorage[category] || [];

    if (resources.length === 0) {
      return <p className="text-center text-gray-600">No resources available yet.</p>;
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {resources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            showCategory={showCategory}
            onDownload={handleDownload}
            onPreview={handlePreview}
          />
        ))}
      </div>
    );
  };

  const renderAllResources = () => {
    const allResources: (FileData & { category: string })[] = [];
    Object.entries(fileStorage).forEach(([category, files]) => {
      files.forEach((file) => allResources.push({ ...file, category }));
    });

    if (allResources.length === 0) {
      return <p className="text-center text-gray-600">No files uploaded yet.</p>;
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {allResources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            showCategory
            showDelete
            onDownload={handleDownload}
            onPreview={handlePreview}
            onDelete={handleDelete}
          />
        ))}
      </div>
    );
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <ContentSection>
            <div className="bg-gradient-to-br from-cyan-600 to-[#3d5a80] text-white p-10 rounded-xl mb-10 shadow-lg">
              <h2 className="text-3xl mb-5 italic text-center font-bold">
                In the name of Creator, the Beneficent, the Most Merciful
              </h2>
              <div className="bg-white bg-opacity-10 p-8 rounded-lg backdrop-blur-sm">
                <p className="mb-5 text-justify leading-relaxed">
                  Greetings, may peace and mercy be upon you from the Creator who has blessed me with
                  the opportunity to introduce an exceptional English educational website tailored
                  specifically for students in schools and colleges, aligning closely with their
                  syllabi. This site is also designed for those keen on mastering basic grammar
                  principles.
                </p>
                <p className="mb-5 text-justify leading-relaxed">
                  In traditional classrooms, esteemed teachers often find themselves constrained by
                  time when delivering lectures on grammar topics. They may only manage to provide a
                  few examples within the allotted time. However, when students return home and
                  attempt to practice from conventional grammar books, they encounter difficulties due
                  to insufficient examples or a mix of examples covering various rules.
                </p>
                <p className="text-justify leading-relaxed">
                  Recognizing this challenge, I have endeavored to compile a comprehensive array of
                  grammar rules accompanied by a plethora of examples tailored to each individual
                  rule. This approach aims to ensure that learners grasp concepts with ease and
                  proficiency.
                </p>
              </div>
            </div>

            <InfoCard title="Welcome to English is Power">
              <p>
                At English is Power, we are committed to providing quality educational resources that
                empower students to excel in their academic journey. Our platform offers comprehensive
                materials across various subjects, with a special focus on English language mastery
                and grammar excellence.
              </p>
            </InfoCard>
          </ContentSection>
        );

      case 'literature':
        return (
          <ContentSection title="Literature Resources">
            <InfoCard title="Explore Literature">
              <p>
                Discover a wide range of literary works, analysis, and study materials to enhance your
                understanding of English literature.
              </p>
            </InfoCard>
            {renderResources('literature')}
          </ContentSection>
        );

      case 'grammar':
        return (
          <ContentSection title="Grammar Resources">
            <InfoCard title="Master English Grammar">
              <p>
                Comprehensive grammar rules with extensive examples for each topic. Learn at your own
                pace with our detailed explanations and practice materials.
              </p>
            </InfoCard>
            {renderResources('grammar')}
          </ContentSection>
        );

      case 'paragraph-descriptive':
        return (
          <ContentSection title="Paragraph - Descriptive">
            <InfoCard title="Descriptive Paragraphs">
              <p>Learn how to write descriptive paragraphs that paint vivid pictures with words.</p>
            </InfoCard>
            {renderResources('paragraph-descriptive')}
          </ContentSection>
        );

      case 'paragraph-narrative':
        return (
          <ContentSection title="Paragraph - Narrative">
            <InfoCard title="Narrative Paragraphs">
              <p>Master the art of storytelling through narrative paragraph writing.</p>
            </InfoCard>
            {renderResources('paragraph-narrative')}
          </ContentSection>
        );

      case 'paragraph-expository':
        return (
          <ContentSection title="Paragraph - Expository">
            <InfoCard title="Expository Paragraphs">
              <p>Learn to explain, inform, and clarify topics through expository writing.</p>
            </InfoCard>
            {renderResources('paragraph-expository')}
          </ContentSection>
        );

      case 'composition-essay':
        return (
          <ContentSection title="Composition - Essay">
            <InfoCard title="Essay Writing">
              <p>Develop your essay writing skills with structured guides and examples.</p>
            </InfoCard>
            {renderResources('composition-essay')}
          </ContentSection>
        );

      case 'composition-article':
        return (
          <ContentSection title="Composition - Article">
            <InfoCard title="Article Writing">
              <p>Learn to write engaging articles for newspapers and magazines.</p>
            </InfoCard>
            {renderResources('composition-article')}
          </ContentSection>
        );

      case 'composition-report':
        return (
          <ContentSection title="Composition - Report">
            <InfoCard title="Report Writing">
              <p>Master the format and structure of formal and informal reports.</p>
            </InfoCard>
            {renderResources('composition-report')}
          </ContentSection>
        );

      case 'dialogue-formal':
        return (
          <ContentSection title="Formal Dialogue">
            <InfoCard title="Formal Dialogue Writing">
              <p>Learn to write professional and formal dialogues for various situations.</p>
            </InfoCard>
            {renderResources('dialogue-formal')}
          </ContentSection>
        );

      case 'dialogue-informal':
        return (
          <ContentSection title="Informal Dialogue">
            <InfoCard title="Informal Dialogue Writing">
              <p>Practice writing natural, conversational dialogues between friends and family.</p>
            </InfoCard>
            {renderResources('dialogue-informal')}
          </ContentSection>
        );

      case 'story-short':
        return (
          <ContentSection title="Short Story">
            <InfoCard title="Short Story Writing">
              <p>Explore the art of crafting compelling short stories with proper structure.</p>
            </InfoCard>
            {renderResources('story-short')}
          </ContentSection>
        );

      case 'story-moral':
        return (
          <ContentSection title="Moral Story">
            <InfoCard title="Moral Story Writing">
              <p>Learn to write stories with moral lessons and ethical messages.</p>
            </InfoCard>
            {renderResources('story-moral')}
          </ContentSection>
        );

      case 'letter-personal':
        return (
          <ContentSection title="Personal Letter">
            <InfoCard title="Personal Letter Writing">
              <p>Master the format and tone of personal letters to family members.</p>
            </InfoCard>
            {renderResources('letter-personal')}
          </ContentSection>
        );

      case 'letter-friendly':
        return (
          <ContentSection title="Friendly Letter">
            <InfoCard title="Friendly Letter Writing">
              <p>Learn to write warm and engaging letters to friends.</p>
            </InfoCard>
            {renderResources('letter-friendly')}
          </ContentSection>
        );

      case 'letter-business':
        return (
          <ContentSection title="Business Letter">
            <InfoCard title="Business Letter Writing">
              <p>Learn professional business correspondence and letter formats.</p>
            </InfoCard>
            {renderResources('letter-business')}
          </ContentSection>
        );

      case 'letter-application':
        return (
          <ContentSection title="Application Letter">
            <InfoCard title="Application Letter Writing">
              <p>Master job applications, admission letters, and formal requests.</p>
            </InfoCard>
            {renderResources('letter-application')}
          </ContentSection>
        );

      case 'admission-process':
        return (
          <ContentSection title="Admission Process">
            <InfoCard title="How to Apply">
              <p>Follow these steps to complete your admission:</p>
              <ul className="ml-5 space-y-2 list-disc">
                <li>Fill out the online application form</li>
                <li>Submit required documents</li>
                <li>Pay the application fee</li>
                <li>Attend the entrance examination</li>
                <li>Wait for admission confirmation</li>
              </ul>
            </InfoCard>
          </ContentSection>
        );

      case 'notices':
        return (
          <ContentSection title="Notice Board">
            <InfoCard title="Latest Notices">
              <p>Stay updated with the latest announcements and notices.</p>
            </InfoCard>
            {renderResources('notices')}
          </ContentSection>
        );

      case 'admin':
        return (
          <ContentSection title="Admin Dashboard - File Upload">
            <FileUpload onUpload={handleUpload} />
            <h3 className="text-2xl font-bold text-[#3d5a80] mt-10 mb-5">All Uploaded Files</h3>
            {renderAllResources()}
          </ContentSection>
        );

      default:
        return (
          <ContentSection title={activeSection.replace(/-/g, ' ').toUpperCase()}>
            <InfoCard title="Coming Soon">
              <p>This section is under development. Check back soon for updates!</p>
            </InfoCard>
          </ContentSection>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <TopBar />
      <Header onSearch={handleSearch} />
      <Navigation onNavigate={setActiveSection} activeSection={activeSection} />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-5 py-10">{renderSectionContent()}</div>
      </main>

      <Footer />

      <PreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        resource={previewResource}
        onDownload={handleDownload}
      />
    </div>
  );
}

export default App;
