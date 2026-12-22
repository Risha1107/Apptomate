import { SiGooglecloud, SiKubernetes, SiNodedotjs, SiPython, SiReact, SiTensorflow, SiTerraform } from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';

// Real brand marks for the technology loop (in their own colours).
export const BRAND = {
  AWS: [FaAws, '#FF9900'], Azure: [VscAzure, '#0078D4'], GCP: [SiGooglecloud, '#4285F4'], Kubernetes: [SiKubernetes, '#326CE5'],
  Terraform: [SiTerraform, '#844FBA'], Python: [SiPython, '#3776AB'], React: [SiReact, '#58C4DC'], 'Node.js': [SiNodedotjs, '#5FA04E'],
  TensorFlow: [SiTensorflow, '#FF6F00'],
};
