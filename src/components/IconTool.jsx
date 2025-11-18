import { useState, useRef } from 'react';

/**
 * IconTool Component
 * Allows users to add, move, and resize icons/emojis on the image
 */
function IconTool({ icons, onIconsChange }) {
    const [selectedIconId, setSelectedIconId] = useState(null);
    const idCounterRef = useRef(0);

    // Popular emojis to choose from
    const emojiOptions = [
        '😀',
        '😂',
        '🤣',
        '😍',
        '😎',
        '🥳',
        '😢',
        '😡',
        '❤️',
        '💯',
        '🔥',
        '⭐',
        '✨',
        '🎉',
        '🎈',
        '🎁',
        '👍',
        '👎',
        '👏',
        '🙌',
        '💪',
        '🤝',
        '✌️',
        '🤘',
        '🌟',
        '💫',
        '⚡',
        '🌈',
        '☀️',
        '🌙',
        '⭐',
        '💎',
        '🎵',
        '🎶',
        '🎤',
        '🎧',
        '📱',
        '💻',
        '📷',
        '🎮',
        '🍕',
        '🍔',
        '🍟',
        '🍿',
        '🍩',
        '🍰',
        '🎂',
        '☕'
    ];

    /**
     * Add a new icon to the canvas
     */
    /**
     * Add a new icon to the canvas
     */
    const addIcon = (emoji) => {
        idCounterRef.current += 1;
        const newIcon = {
            id: idCounterRef.current,
            emoji: emoji,
            x: 100,
            y: 100,
            size: 48
        };

        onIconsChange([...icons, newIcon]);
        setSelectedIconId(idCounterRef.current);
    };
    /**
     * Update a specific icon property
     */
    const updateIcon = (id, property, value) => {
        const updated = icons.map((icon) => (icon.id === id ? { ...icon, [property]: value } : icon));
        onIconsChange(updated);
    };

    /**
     * Delete an icon
     */
    const deleteIcon = (id) => {
        onIconsChange(icons.filter((icon) => icon.id !== id));
        if (selectedIconId === id) {
            setSelectedIconId(null);
        }
    };

    /**
     * Get the currently selected icon
     */
    const selectedIcon = icons.find((icon) => icon.id === selectedIconId);

    return (
        <div className="control-group">
            <label>
                <span className="control-icon">😀</span>
                Icon/Emoji Tool
            </label>

            {/* Emoji picker */}
            <div className="emoji-picker">
                <div className="emoji-grid">
                    {emojiOptions.map((emoji, index) => (
                        <button
                            key={index}
                            className="emoji-button"
                            onClick={() => addIcon(emoji)}
                            title={`Add ${emoji}`}
                        >
                            {emoji}
                        </button>
                    ))}
                </div>
            </div>

            {/* List of icons */}
            {icons.length > 0 && (
                <div className="icons-list">
                    <div className="icons-header">Icons ({icons.length})</div>
                    {icons.map((icon) => (
                        <div
                            key={icon.id}
                            className={`icon-item ${selectedIconId === icon.id ? 'selected' : ''}`}
                            onClick={() => setSelectedIconId(icon.id)}
                        >
                            <div className="icon-preview">
                                <span style={{ fontSize: '20px' }}>{icon.emoji}</span>
                            </div>
                            <div className="icon-info">Size: {icon.size}px</div>
                            <button
                                className="btn btn-small btn-danger"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteIcon(icon.id);
                                }}
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Edit selected icon */}
            {selectedIcon && (
                <div className="icon-edit-panel">
                    <div className="icon-edit-header">Edit Icon</div>

                    {/* Size */}
                    <div className="form-group">
                        <label className="form-label">Size: {selectedIcon.size}px</label>
                        <input
                            type="range"
                            min="16"
                            max="200"
                            value={selectedIcon.size}
                            onChange={(e) => updateIcon(selectedIcon.id, 'size', Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    {/* Position X */}
                    <div className="form-group">
                        <label className="form-label">Position X: {selectedIcon.x}px</label>
                        <input
                            type="range"
                            min="0"
                            max="1000"
                            value={selectedIcon.x}
                            onChange={(e) => updateIcon(selectedIcon.id, 'x', Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    {/* Position Y */}
                    <div className="form-group">
                        <label className="form-label">Position Y: {selectedIcon.y}px</label>
                        <input
                            type="range"
                            min="0"
                            max="1000"
                            value={selectedIcon.y}
                            onChange={(e) => updateIcon(selectedIcon.id, 'y', Number(e.target.value))}
                            className="slider"
                        />
                    </div>

                    {/* Quick position buttons */}
                    <div className="form-group">
                        <label className="form-label">Quick Position:</label>
                        <div className="button-group-inline">
                            <button
                                className="btn btn-small btn-secondary"
                                onClick={() => {
                                    updateIcon(selectedIcon.id, 'x', 50);
                                    updateIcon(selectedIcon.id, 'y', 50);
                                }}
                            >
                                Top Left
                            </button>
                            <button
                                className="btn btn-small btn-secondary"
                                onClick={() => {
                                    updateIcon(selectedIcon.id, 'x', 400);
                                    updateIcon(selectedIcon.id, 'y', 50);
                                }}
                            >
                                Top Right
                            </button>
                        </div>
                        <div className="button-group-inline" style={{ marginTop: '0.5rem' }}>
                            <button
                                className="btn btn-small btn-secondary"
                                onClick={() => {
                                    updateIcon(selectedIcon.id, 'x', 50);
                                    updateIcon(selectedIcon.id, 'y', 400);
                                }}
                            >
                                Bottom Left
                            </button>
                            <button
                                className="btn btn-small btn-secondary"
                                onClick={() => {
                                    updateIcon(selectedIcon.id, 'x', 400);
                                    updateIcon(selectedIcon.id, 'y', 400);
                                }}
                            >
                                Bottom Right
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default IconTool;
