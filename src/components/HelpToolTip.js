import React, {useState} from 'react';

const styles = {
    container:{ position: 'relative', display: 'inline-block', marginLeft: '8px' },
    icon:{
        cursor: 'pointer',
        backgroundColor: '#9f58b9ff',
        color: 'white',
        borderRadius: '50%',
        width: '20px',
        height: '20px',
        textAlign: 'center',
        fontSize: '14px',
        lineHeight: '20px',
        display: 'inline-block',
    },
    tooltip:{
        position: 'absolute',
        bottom: '125%',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#333',
        color: '#fff',
        padding: '8px',
        borderRadius: '4px',
        width: '200px',
        zIndex: 1,
        fontSize: '12px',
        textAlign: 'center',
        boxSizing: 'border-box'
    },
}

const HelpToolTip = ({text, children, visible}) => {
    const [isVisible, setIsVisible] = useState(false);

     // If parent provides `visible`, use it. Otherwise fall back to internal state.
    const effectiveVisible = typeof visible === 'boolean' ? visible : isVisible;

    return (
        <div
            style={styles.container}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}>
            <div
                style={styles.icon}
                tabIndex={0}
                role="button"
                aria-label="Ayuda"
                onFocus={() => setIsVisible(true)}
                onBlur={() => setIsVisible(false)}>
                {children || '?'}
            </div>

            {effectiveVisible && (
                <div style={styles.tooltip} role="tooltip">
                    {text}
                </div>
            )}
        </div>
    );
}
export default HelpToolTip;