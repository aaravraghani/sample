import React from 'react';
import './App.css';

// CSS Modules styles (inline for simplicity)
const styles = {
  goalCard: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    border: '1px solid #f0f0f0',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '140px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  
  goalCardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
    borderColor: '#e0e0e0'
  },

  categoryIndicator: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    height: '4px',
    borderRadius: '16px 16px 0 0'
  },

  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px',
    marginTop: '8px'
  },

  title: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1a1a1a',
    lineHeight: '1.4',
    margin: '0',
    flex: '1',
    wordBreak: 'break-word'
  },

  category: {
    fontSize: '12px',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    padding: '4px 8px',
    borderRadius: '12px',
    whiteSpace: 'nowrap',
    flexShrink: '0'
  },

  progressSection: {
    marginTop: 'auto'
  },

  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },

  progressLabel: {
    fontSize: '14px',
    color: '#666666',
    fontWeight: '500'
  },

  progressPercentage: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#1a1a1a'
  },

  progressBar: {
    width: '100%',
    height: '8px',
    backgroundColor: '#f5f5f5',
    borderRadius: '4px',
    overflow: 'hidden',
    position: 'relative'
  },

  progressFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 0.6s ease-out',
    background: 'linear-gradient(90deg, currentColor 0%, currentColor 100%)'
  }
};

// Category color schemes
const categoryColors = {
  health: { primary: '#10B981', secondary: '#D1FAE5', text: '#065F46' },
  career: { primary: '#3B82F6', secondary: '#DBEAFE', text: '#1E40AF' },
  personal: { primary: '#8B5CF6', secondary: '#EDE9FE', text: '#5B21B6' },
  finance: { primary: '#F59E0B', secondary: '#FEF3C7', text: '#92400E' },
  education: { primary: '#EF4444', secondary: '#FEE2E2', text: '#DC2626' },
  travel: { primary: '#06B6D4', secondary: '#CFFAFE', text: '#0E7490' },
  default: { primary: '#6B7280', secondary: '#F3F4F6', text: '#374151' }
};

const GoalCard = ({ 
  title = "Complete Marathon Training",
  progress = 65,
  category = "health",
  onClick = () => console.log('Goal card clicked'),
  ...props 
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  
  const categoryColor = categoryColors[category] || categoryColors.default;
  
  const cardStyle = {
    ...styles.goalCard,
    ...(isHovered ? styles.goalCardHover : {})
  };

  const categoryStyle = {
    ...styles.category,
    backgroundColor: categoryColor.secondary,
    color: categoryColor.text
  };

  const progressFillStyle = {
    ...styles.progressFill,
    width: `${Math.min(Math.max(progress, 0), 100)}%`,
    color: categoryColor.primary
  };

  return (
    <div 
      style={cardStyle}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      <div 
        style={{
          ...styles.categoryIndicator,
          backgroundColor: categoryColor.primary
        }}
      />
      
      <div style={styles.header}>
        <h3 style={styles.title}>{title}</h3>
        <span style={categoryStyle}>
          {category}
        </span>
      </div>
      
      <div style={styles.progressSection}>
        <div style={styles.progressHeader}>
          <span style={styles.progressLabel}>Progress</span>
          <span style={styles.progressPercentage}>{progress}%</span>
        </div>
        
        <div style={styles.progressBar}>
          <div style={progressFillStyle} />
        </div>
      </div>
    </div>
  );
};

// Main App component
function App() {
  const sampleGoals = [
    {
      id: 1,
      title: "Complete Marathon Training",
      progress: 65,
      category: "health"
    },
    {
      id: 2,
      title: "Learn React & Next.js",
      progress: 40,
      category: "education"
    },
    {
      id: 3,
      title: "Save $10,000 Emergency Fund",
      progress: 85,
      category: "finance"
    },
    {
      id: 4,
      title: "Get Promoted to Senior Developer",
      progress: 30,
      category: "career"
    },
    {
      id: 5,
      title: "Visit Japan",
      progress: 20,
      category: "travel"
    },
    {
      id: 6,
      title: "Read 24 Books This Year",
      progress: 75,
      category: "personal"
    }
  ];

  const handleGoalClick = (goal) => {
    alert(`Viewing details for: ${goal.title}`);
  };

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#fafafa',
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#1a1a1a',
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          My Goals Dashboard
        </h1>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {sampleGoals.map(goal => (
            <GoalCard
              key={goal.id}
              title={goal.title}
              progress={goal.progress}
              category={goal.category}
              onClick={() => handleGoalClick(goal)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
