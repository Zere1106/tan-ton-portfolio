import React from 'react';
import { createRoot } from 'react-dom/client';
import { RedesignPreview } from './components/RedesignPreview';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/kalam/latin-400.css';

createRoot(document.getElementById('root')).render(<RedesignPreview />);
