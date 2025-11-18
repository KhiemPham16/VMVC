/**
 * EffectControls Component
 * Handles all image effect controls: blur, grayscale, brightness, contrast, flip, and rotate
 */
function EffectControls({ filters, onFilterChange, onToggleFlip, onRotate, onReset }) {
    /**
     * Handle slider changes
     */
    const handleSliderChange = (filterName, value) => {
        onFilterChange(filterName, Number(value));
    };

    return (
        <div className="effects-section">
            <h2>🎨 Effects & Filters</h2>

            {/* Blur Control */}
            <div className="control-group">
                <label>
                    <span className="control-icon">🌫️</span>
                    Blur: {filters.blur}px
                </label>
                <input
                    type="range"
                    min="0"
                    max="20"
                    value={filters.blur}
                    onChange={(e) => handleSliderChange('blur', e.target.value)}
                    className="slider"
                />
            </div>

            {/* Brightness Control */}
            <div className="control-group">
                <label>
                    <span className="control-icon">☀️</span>
                    Brightness: {filters.brightness}%
                </label>
                <input
                    type="range"
                    min="0"
                    max="200"
                    value={filters.brightness}
                    onChange={(e) => handleSliderChange('brightness', e.target.value)}
                    className="slider"
                />
            </div>

            {/* Contrast Control */}
            <div className="control-group">
                <label>
                    <span className="control-icon">🔆</span>
                    Contrast: {filters.contrast}%
                </label>
                <input
                    type="range"
                    min="0"
                    max="200"
                    value={filters.contrast}
                    onChange={(e) => handleSliderChange('contrast', e.target.value)}
                    className="slider"
                />
            </div>

            {/* Grayscale Control */}
            <div className="control-group">
                <label>
                    <span className="control-icon">⚫</span>
                    Grayscale: {filters.grayscale}%
                </label>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters.grayscale}
                    onChange={(e) => handleSliderChange('grayscale', e.target.value)}
                    className="slider"
                />
            </div>

            {/* Transform Controls */}
            <div className="control-group">
                <label>
                    <span className="control-icon">🔄</span>
                    Transformations
                </label>
                <div className="button-group">
                    <button
                        className={`btn btn-secondary ${filters.flipH ? 'active' : ''}`}
                        onClick={() => onToggleFlip('flipH')}
                    >
                        ↔️ Flip Horizontal
                    </button>
                    <button
                        className={`btn btn-secondary ${filters.flipV ? 'active' : ''}`}
                        onClick={() => onToggleFlip('flipV')}
                    >
                        ↕️ Flip Vertical
                    </button>
                    <button className="btn btn-secondary" onClick={onRotate}>
                        🔃 Rotate 90°
                    </button>
                </div>
            </div>

            {/* Reset Button */}
            <div className="control-group">
                <button className="btn btn-warning btn-full-width" onClick={onReset}>
                    ↩️ Reset All Effects
                </button>
            </div>
        </div>
    );
}

export default EffectControls;
