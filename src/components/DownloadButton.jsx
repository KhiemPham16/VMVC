import { useRef } from 'react';

/**
 * DownloadButton Component
 * Handles image download with random number appended
 * Supports multiple formats: PNG, JPG, JPEG, WebP
 */
function DownloadButton({ canvasRef }) {
    const linkRef = useRef(null);

    /**
     * Generate random number for filename
     */
    const generateRandomNumber = () => {
        return Math.floor(Math.random() * 1000000);
    };

    /**
     * Download the edited image with specified format
     */
    const downloadImage = (format) => {
        if (!canvasRef || !canvasRef.current) {
            alert('Please upload and edit an image first');
            return;
        }

        const canvas = canvasRef.current;
        const randomNum = generateRandomNumber();

        // Determine MIME type based on format
        let mimeType;
        let extension = format.toLowerCase();

        switch (extension) {
            case 'jpg':
            case 'jpeg':
                mimeType = 'image/jpeg';
                extension = 'jpg';
                break;
            case 'png':
                mimeType = 'image/png';
                break;
            case 'webp':
                mimeType = 'image/webp';
                break;
            default:
                mimeType = 'image/png';
                extension = 'png';
        }

        try {
            // Convert canvas to data URL
            const dataURL = canvas.toDataURL(mimeType, 0.95);

            // Create download link
            const link = document.createElement('a');
            link.download = `edited-image-${randomNum}.${extension}`;
            link.href = dataURL;

            // Trigger download
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Error downloading image:', error);
            alert('Failed to download image. Please try again.');
        }
    };

    return (
        <div className="download-section">
            <div className="action-buttons">
                <div className="download-label">
                    <span className="control-icon">💾</span>
                    Download As:
                </div>

                <button className="btn btn-success" onClick={() => downloadImage('png')}>
                    💾 PNG
                </button>

                <button className="btn btn-success" onClick={() => downloadImage('jpg')}>
                    💾 JPG
                </button>

                <button className="btn btn-success" onClick={() => downloadImage('jpeg')}>
                    💾 JPEG
                </button>

                <button className="btn btn-success" onClick={() => downloadImage('webp')}>
                    💾 WebP
                </button>
            </div>

            {/* Hidden link for download */}
            <a ref={linkRef} style={{ display: 'none' }} />
        </div>
    );
}

export default DownloadButton;
