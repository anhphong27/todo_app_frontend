import React from 'react';
import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const LucideIcon: React.FC<LucideIconProps> = ({ name, className = '', size = 20 }) => {
  // Safe lookup for standard lucide icons
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Fallback icon if the requested one is not found
    const Fallback = Icons.HelpCircle;
    return <Fallback className={className} size={size} />;;
  }

  return <IconComponent className={className} size={size} />;
};
