import { useRef, useEffect, useCallback } from 'react';

/**
 * ImageEditor Component
 * Handles canvas rendering with filters and transformations
 * Manages text overlays and icon overlays
 */
function ImageEditor({ image, filters, textBoxes, icons, onCanvasReady }) {
    const canvasRef = useRef(null);
    const compositeCanvasRef = useRef(null);

    /**
     * Apply filters and render everything on canvas
     */
    const renderCanvas = useCallback(() => {
        if (!image || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Set canvas size based on rotation
        if (filters.rotation === 90 || filters.rotation === 270) {
            canvas.width = image.height;
            canvas.height = image.width;
        } else {
            canvas.width = image.width;
            canvas.height = image.height;
        }

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Save context state
        ctx.save();

        // Apply transformations
        ctx.translate(canvas.width / 2, canvas.height / 2);

        // Apply rotation
        ctx.rotate((filters.rotation * Math.PI) / 180);

        // Apply flip
        const scaleX = filters.flipH ? -1 : 1;
        const scaleY = filters.flipV ? -1 : 1;
        ctx.scale(scaleX, scaleY);

        // Apply CSS filters
        ctx.filter = `
      blur(${filters.blur}px)
      brightness(${filters.brightness}%)
      contrast(${filters.contrast}%)
      grayscale(${filters.grayscale}%)
    `;

        // Draw image centered
        ctx.drawImage(image, -image.width / 2, -image.height / 2, image.width, image.height);

        // Restore context state
        ctx.restore();

        // Draw text boxes on top
        textBoxes.forEach((textBox) => {
            ctx.save();
            ctx.font = `${textBox.fontSize}px ${textBox.fontFamily || 'Arial'}`;
            ctx.fillStyle = textBox.color;
            ctx.textBaseline = 'top';

            // Add text shadow for better visibility
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            ctx.shadowBlur = 3;
            ctx.shadowOffsetX = 1;
            ctx.shadowOffsetY = 1;

            ctx.fillText(textBox.text, textBox.x, textBox.y);
            ctx.restore();
        });

        // Draw icons/emojis on top
        icons.forEach((icon) => {
            ctx.save();
            ctx.font = `${icon.size}px Arial`;
            ctx.textBaseline = 'top';
            ctx.fillText(icon.emoji, icon.x, icon.y);
            ctx.restore();
        });

        // Notify parent that canvas is ready for export
        if (onCanvasReady) {
            onCanvasReady(canvas);
        }
    }, [image, filters, textBoxes, icons, onCanvasReady]);

    /**
     * Re-render canvas when dependencies change
     */
    useEffect(() => {
        renderCanvas();
    }, [renderCanvas]);

    return (
        <div className="canvas-container">
            <canvas ref={canvasRef} className="preview-canvas" />
            {/* Hidden composite canvas for exporting */}
            <canvas ref={compositeCanvasRef} style={{ display: 'none' }} />
        </div>
    );
}

export default ImageEditor;
