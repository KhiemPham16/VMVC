import { useState, useRef } from 'react';

/**
 * TextTool Component
 * Allows users to add, edit, move, and style text boxes on the image
 */
function TextTool({ textBoxes, onTextBoxesChange }) {
    const [newText, setNewText] = useState('');
    const [selectedTextId, setSelectedTextId] = useState(null);
    const idCounterRef = useRef(0);

    /**
     * Add a new text box to the canvas
     */
    const addTextBox = () => {
        if (!newText.trim()) return;

        idCounterRef.current += 1;
        const newTextBox = {
            id: idCounterRef.current,
            text: newText,
            x: 50,
            y: 50,
            fontSize: 32,
            color: '#ffffff',
            fontFamily: 'Arial'
        };

        onTextBoxesChange([...textBoxes, newTextBox]);
        setNewText('');
    };
    /**
     * Update a specific text box property
     */
    const updateTextBox = (id, property, value) => {
        const updated = textBoxes.map((tb) => (tb.id === id ? { ...tb, [property]: value } : tb));
        onTextBoxesChange(updated);
    };

    /**
     * Delete a text box
     */
    const deleteTextBox = (id) => {
        onTextBoxesChange(textBoxes.filter((tb) => tb.id !== id));
        if (selectedTextId === id) {
            setSelectedTextId(null);
        }
    };

    /**
     * Get the currently selected text box
     */
    const selectedText = textBoxes.find((tb) => tb.id === selectedTextId);

    return (
        <div className="control-group">
            <label>
                <span className="control-icon">📝</span>
                Text Tool
            </label>

            {/* Add new text */}
            <div className="text-input-group">
                <input
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Enter text..."
                    className="text-input"
                    onKeyPress={(e) => e.key === 'Enter' && addTextBox()}
                />
                <button className="btn btn-small btn-primary" onClick={addTextBox} disabled={!newText.trim()}>
                    ➕ Add Text
                </button>
            </div>

            {/* List of text boxes */}
            {textBoxes.length > 0 && (
                <div className="text-boxes-list">
                    <div className="text-boxes-header">Text Boxes ({textBoxes.length})</div>
                    {textBoxes.map((textBox) => (
                        <div
                            key={textBox.id}
                            className={`text-box-item ${selectedTextId === textBox.id ? 'selected' : ''}`}
                            onClick={() => setSelectedTextId(textBox.id)}
                        >
                            <div className="text-box-preview">
                                <span style={{ color: textBox.color, fontSize: '14px' }}>
                                    {textBox.text.substring(0, 20)}
                                    {textBox.text.length > 20 ? '...' : ''}
                                </span>
                            </div>
                            <button
                                className="btn btn-small btn-danger"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteTextBox(textBox.id);
                                }}
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Edit selected text box */}
            {selectedText && (
                <div className="text-edit-panel">
                    <div className="text-edit-header">Edit Text</div>

                    {/* Text content */}
                    <div className="form-group">
                        <label className="form-label">Text:</label>
                        <input
                            type="text"
                            value={selectedText.text}
                            onChange={(e) => updateTextBox(selectedText.id, 'text', e.target.value)}
                            className="text-input"
                        />
                    </div>

                    {/* Font size */}
                    <div className="form-group">
                        <label className="form-label">Font Size: {selectedText.fontSize}px</label>
                        <input
                            type="range"
                            min="12"
                            max="120"
                            value={selectedText.fontSize}
                            onChange={(e) => updateTextBox(selectedText.id, 'fontSize', Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    {/* Color */}
                    <div className="form-group">
                        <label className="form-label">Color:</label>
                        <div className="color-picker-group">
                            <input
                                type="color"
                                value={selectedText.color}
                                onChange={(e) => updateTextBox(selectedText.id, 'color', e.target.value)}
                                className="color-input"
                            />
                            <input
                                type="text"
                                value={selectedText.color}
                                onChange={(e) => updateTextBox(selectedText.id, 'color', e.target.value)}
                                className="color-text-input"
                                placeholder="#ffffff"
                            />
                        </div>
                    </div>

                    {/* Position X */}
                    <div className="form-group">
                        <label className="form-label">Position X: {selectedText.x}px</label>
                        <input
                            type="range"
                            min="0"
                            max="1000"
                            value={selectedText.x}
                            onChange={(e) => updateTextBox(selectedText.id, 'x', Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    {/* Position Y */}
                    <div className="form-group">
                        <label className="form-label">Position Y: {selectedText.y}px</label>
                        <input
                            type="range"
                            min="0"
                            max="1000"
                            value={selectedText.y}
                            onChange={(e) => updateTextBox(selectedText.id, 'y', Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    {/* Font family */}
                    <div className="form-group">
                        <label className="form-label">Font:</label>
                        <select
                            value={selectedText.fontFamily}
                            onChange={(e) => updateTextBox(selectedText.id, 'fontFamily', e.target.value)}
                            className="select-input"
                        >
                            <option value="Arial">Arial</option>
                            <option value="Helvetica">Helvetica</option>
                            <option value="Times New Roman">Times New Roman</option>
                            <option value="Courier New">Courier New</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Verdana">Verdana</option>
                            <option value="Comic Sans MS">Comic Sans MS</option>
                            <option value="Impact">Impact</option>
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TextTool;
