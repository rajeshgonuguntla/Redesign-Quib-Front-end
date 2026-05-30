import axios from 'axios';
import type { CertificateItem } from './types';

interface CertificateDto {
  id: string;
  certificateCode: string;
  title: string;
  scorePercent: number;
  issuedAt: string;
  skills: string[];
  recipientName: string;
  status: string;
}

export async function fetchCertificates(): Promise<CertificateItem[]> {
  const res = await axios.get<CertificateDto[]>('/api/certificates');
  return res.data.map((c) => ({
    id: c.id,
    title: c.title,
    issueDate: new Date(c.issuedAt).toLocaleDateString(undefined, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    score: c.scorePercent,
    certificateId: c.certificateCode,
    skills: c.skills ?? [],
  }));
}

export interface VerifiedCertificate {
  status: 'valid' | 'invalid';
  id?: string;
  name?: string;
  course?: string;
  score?: number;
  issueDate?: string;
}

export async function verifyCertificate(certificateCode: string): Promise<VerifiedCertificate> {
  const res = await axios.get(`/api/certificates/verify/${encodeURIComponent(certificateCode)}`);
  return res.data;
}

export async function fetchCertificateStats(): Promise<{ total: number; avgScore: number; thisMonth: number }> {
  const certs = await fetchCertificates();
  const now = new Date();
  const month = now.toLocaleString(undefined, { month: 'long', year: 'numeric' });
  const thisMonth = certs.filter((c) => c.issueDate.includes(now.getFullYear().toString())).length;
  const avgScore = certs.length
    ? Math.round(certs.reduce((sum, c) => sum + c.score, 0) / certs.length)
    : 0;
  return { total: certs.length, avgScore, thisMonth };
}
