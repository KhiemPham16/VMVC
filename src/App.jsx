import { useState, useRef } from 'react';
import './App.css';
import ImageEditor from './components/ImageEditor';
import TextTool from './components/TextTool';
import IconTool from './components/IconTool';
import DownloadButton from './components/DownloadButton';
import EffectControls from './components/EffectControls';

function App() {
    // State management
    const [image, setImage] = useState(null);
    const [filters, setFilters] = useState({
        blur: 0,
        brightness: 100,
        contrast: 100,
        grayscale: 0,
        flipH: false,
        flipV: false,
        rotation: 0
    });
    const [textBoxes, setTextBoxes] = useState([]);
    const [icons, setIcons] = useState([]);

    // Refs
    const canvasRef = useRef(null);
    const fileInputRef = useRef(null);
    /**
     * Handle image upload from user's computer
     */
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    setImage(img);
                    // Reset everything when new image is uploaded
                    setFilters({
                        blur: 0,
                        brightness: 100,
                        contrast: 100,
                        grayscale: 0,
                        flipH: false,
                        flipV: false,
                        rotation: 0
                    });
                    setTextBoxes([]);
                    setIcons([]);
                };
                img.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    };

    /**
     * Handle filter changes
     */
    const handleFilterChange = (filterName, value) => {
        setFilters((prev) => ({
            ...prev,
            [filterName]: value
        }));
    };

    /**
     * Toggle flip filters
     */
    const toggleFlip = (direction) => {
        setFilters((prev) => ({
            ...prev,
            [direction]: !prev[direction]
        }));
    };

    /**
     * Rotate image by 90 degrees
     */
    const rotateImage = () => {
        setFilters((prev) => ({
            ...prev,
            rotation: (prev.rotation + 90) % 360
        }));
    };

    /**
     * Reset all filters to default
     */
    const resetFilters = () => {
        setFilters({
            blur: 0,
            brightness: 100,
            contrast: 100,
            grayscale: 0,
            flipH: false,
            flipV: false,
            rotation: 0
        });
    };

    /**
     * Callback when canvas is ready (for download functionality)
     */
    const handleCanvasReady = (canvas) => {
        canvasRef.current = canvas;
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>📸 Photo Editor Pro</h1>
                <p>Edit your photos with advanced tools - all in your browser!</p>
            </header>

            <main className="app-main">
                {/* Upload Section */}
                <div className="upload-section">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        style={{ display: 'none' }}
                    />
                    <button className="btn btn-primary" onClick={() => fileInputRef.current.click()}>
                        📁 Upload Image
                    </button>
                </div>

                {/* Editor Section */}
                {image && (
                    <div className="editor-container">
                        {/* Canvas Preview */}
                        <ImageEditor
                            image={image}
                            filters={filters}
                            textBoxes={textBoxes}
                            icons={icons}
                            onCanvasReady={handleCanvasReady}
                        />

                        {/* Controls Section */}
                        <div className="controls-section">
                            <h2>🛠️ Tools & Effects</h2>

                            {/* Effect Controls */}
                            <EffectControls
                                filters={filters}
                                onFilterChange={handleFilterChange}
                                onToggleFlip={toggleFlip}
                                onRotate={rotateImage}
                                onReset={resetFilters}
                            />

                            {/* Text Tool */}
                            <TextTool textBoxes={textBoxes} onTextBoxesChange={setTextBoxes} />

                            {/* Icon Tool */}
                            <IconTool icons={icons} onIconsChange={setIcons} />

                            {/* Download Button */}
                            <DownloadButton canvasRef={canvasRef} />
                        </div>
                    </div>
                )}

                {/* Welcome Message */}
                {!image && (
                    <div className="welcome-message">
                        <div className="welcome-icon">🖼️</div>
                        <h2>Welcome to Photo Editor Pro!</h2>
                        <p>Upload an image to get started with advanced editing</p>
                        <ul className="features-list">
                            <li>✨ Apply blur, brightness, contrast, and grayscale effects</li>
                            <li>🔄 Flip and rotate images</li>
                            <li>📝 Add custom text with colors and fonts</li>
                            <li>� Add emojis and icons</li>
                            <li>💾 Download in PNG, JPG, JPEG, or WebP format</li>
                        </ul>
                    </div>
                )}
            </main>

            <footer className="app-footer">
                <p>Made with ❤️ using React + Vite | All processing done in your browser</p>
            </footer>
        </div>
    );
}

export default App;
