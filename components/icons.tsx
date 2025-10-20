
import React from 'react';
import { Sparkles, Play, RotateCcw, CheckCircle, XCircle, FileText, LoaderCircle } from 'lucide-react';

const iconProps = {
  size: 20,
  className: "inline-block mr-2"
};

export const SparklesIcon = () => <Sparkles {...iconProps} />;
export const PlayIcon = () => <Play {...iconProps} size={18} />;
export const RotateCcwIcon = () => <RotateCcw {...iconProps} />;
export const CheckCircleIcon = () => <CheckCircle className="inline-block mr-2 text-green-500" size={24} />;
export const XCircleIcon = () => <XCircle className="inline-block mr-2 text-red-500" size={24} />;
export const FileTextIcon = () => <FileText {...iconProps} />;
export const LoaderIcon = () => <LoaderCircle className="animate-spin" size={24} />;
