import { useState } from 'react';
import { generateGPFPdf } from './generatePdf';
import type { GPFFormData } from './generatePdf';
import './GPFForm.css';

const initialData: GPFFormData = {
  schoolName: '', designation: '', employeeName: '', gpfAccountNo: '',
  schoolUdiseId: '', headmasterName: '', headmasterMobile: '', clerkName: '',
  clerkMobile: '', applicationDate: '', advancePurpose: '', dateOfBirth: '',
  dateOfJoining: '', retirementDate: '', totalService: '', basicSalary: '',
  balanceInAccount: '', amountRequested: '', totalInstallments: '', bankName: '',
  bankBranch: '', mobile: '', panCard: '', aadhaar: '', employeeShalarth: '',
  bankAccountNo: '', ifscCode: '',
};

const sampleData: GPFFormData = {
  employeeName:      'Dhanaji Krishna Chougule',
  designation:       'Saha Shikshak',
  mobile:            '8495848624',
  dateOfBirth:       '15-07-1972',
  dateOfJoining:     '25-07-2005',
  retirementDate:    '31-07-2030',
  totalService:      '25',
  basicSalary:       '62100',
  panCard:           'AMMPC9024G',
  aadhaar:           '8856 1127 7389',
  employeeShalarth:  '04DEDDKCM7201',
  schoolName:        'Ratnadeep High School & Junior College Ganganagar Kabnur',
  schoolUdiseId:     '04260100165',
  headmasterName:    'Shri. Ramesh Patil',
  headmasterMobile:  '9876543210',
  clerkName:         'Shri. Suresh Jadhav',
  clerkMobile:       '9823456780',
  gpfAccountNo:      'KPR/22358',
  balanceInAccount:  '974265',
  amountRequested:   '1000000',
  advancePurpose:    'Gruhakarz Partaped',
  totalInstallments: '60',
  applicationDate:   '01-06-2024',
  bankName:          'K.D.C.C. Kolhapur',
  bankBranch:        'Ichalkaranji Main',
  bankAccountNo:     '013011002000321',
  ifscCode:          'IBKL0463KDC',
};

type FieldDef = { key: keyof GPFFormData; label: string; placeholder?: string; span?: boolean };

const sections: { title: string; icon: string; fields: FieldDef[] }[] = [
  {
    title: 'Employee Details',
    icon: '👤',
    fields: [
      { key: 'employeeName',    label: 'Full Name',            placeholder: 'e.g. Dhanaji Krishna Chougule', span: true },
      { key: 'designation',     label: 'Designation',          placeholder: 'e.g. Saha Shikshak' },
      { key: 'mobile',          label: 'Mobile Number',        placeholder: '10-digit mobile' },
      { key: 'dateOfBirth',     label: 'Date of Birth',        placeholder: 'DD-MM-YYYY' },
      { key: 'dateOfJoining',   label: 'Date of Joining',      placeholder: 'DD-MM-YYYY' },
      { key: 'retirementDate',  label: 'Retirement Date',      placeholder: 'DD-MM-YYYY' },
      { key: 'totalService',    label: 'Total Service (years)',placeholder: 'e.g. 25' },
      { key: 'basicSalary',     label: 'Basic Salary (₹)',     placeholder: 'e.g. 62100' },
      { key: 'panCard',         label: 'PAN Card Number',      placeholder: 'e.g. AMMPC9024G' },
      { key: 'aadhaar',         label: 'Aadhaar Number',       placeholder: 'e.g. 8856 1127 7389' },
      { key: 'employeeShalarth',label: 'Employee Shalarth ID', placeholder: 'e.g. 04DEDDKCM7201' },
    ],
  },
  {
    title: 'School / Institution Details',
    icon: '🏫',
    fields: [
      { key: 'schoolName',      label: 'School Name',              placeholder: 'Full school name', span: true },
      { key: 'schoolUdiseId',   label: 'School UDISE / Shalarth ID', placeholder: 'e.g. 04260100165' },
      { key: 'headmasterName',  label: 'Headmaster Name',          placeholder: 'Shri / Smt.' },
      { key: 'headmasterMobile',label: 'Headmaster Mobile',        placeholder: '10-digit mobile' },
      { key: 'clerkName',       label: 'Clerk Name',               placeholder: 'Shri / Smt.' },
      { key: 'clerkMobile',     label: 'Clerk Mobile',             placeholder: '10-digit mobile' },
    ],
  },
  {
    title: 'GPF Advance Details',
    icon: '📋',
    fields: [
      { key: 'gpfAccountNo',    label: 'GPF Account Number',           placeholder: 'e.g. KPR/22358' },
      { key: 'balanceInAccount',label: 'Balance in GPF Account (₹)',   placeholder: 'e.g. 974265' },
      { key: 'amountRequested', label: 'Amount Requested (₹)',         placeholder: 'e.g. 1000000' },
      { key: 'advancePurpose',  label: 'Purpose of Advance',           placeholder: 'e.g. Gruhakarz Partaped', span: true },
      { key: 'totalInstallments',label: 'Total Repayment Installments',placeholder: 'e.g. 60' },
      { key: 'applicationDate', label: 'Application Date',             placeholder: 'DD-MM-YYYY' },
    ],
  },
  {
    title: 'Bank Details',
    icon: '🏦',
    fields: [
      { key: 'bankName',      label: 'Bank Name',           placeholder: 'e.g. K.D.C.C. Kolhapur' },
      { key: 'bankBranch',    label: 'Branch Name',         placeholder: 'e.g. Ichalkaranji Main' },
      { key: 'bankAccountNo', label: 'Account Number',      placeholder: 'e.g. 013011002000321' },
      { key: 'ifscCode',      label: 'IFSC Code',           placeholder: 'e.g. IBKL0463KDC' },
    ],
  },
];

export default function GPFForm() {
  const [formData, setFormData] = useState<GPFFormData>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [useSample, setUseSample] = useState(false);

  const handleChange = (key: keyof GPFFormData, value: string) =>
    setFormData(prev => ({ ...prev, [key]: value }));

  const handleSampleToggle = (checked: boolean) => {
    setUseSample(checked);
    setFormData(checked ? sampleData : initialData);
  };

  const handleDownload = async () => {
    setShowConfirm(false);
    setLoading(true);
    setError('');
    try {
      const pdfBytes = await generateGPFPdf(formData);
      const blob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `GPF_NR_${formData.employeeName || 'Form'}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to generate PDF. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filledCount = Object.values(formData).filter(v => v.trim() !== '').length;
  const totalCount = Object.keys(formData).length;
  const progress = Math.round((filledCount / totalCount) * 100);

  return (
    <>
      {/* ── Confirmation Dialog ── */}
      {showConfirm && (
        <div className="dialog-backdrop" onClick={() => setShowConfirm(false)}>
          <div className="dialog" onClick={e => e.stopPropagation()}>
            <div className="dialog-icon">📄</div>
            <h2>Download PDF?</h2>
            <p>
              This will generate and download the filled GPF NR Format PDF
              {formData.employeeName && <> for <strong>{formData.employeeName}</strong></>}.
            </p>
            <div className="dialog-actions">
              <button className="btn-cancel" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
              <button className="btn-confirm" onClick={handleDownload}>
                Yes, Download
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="gpf-page">
        {/* ── Header ── */}
        <header className="gpf-header">
          <div className="header-badge">Government of Maharashtra</div>
          <h1>GPF NR Format</h1>
          <p>General Provident Fund — Non-Refundable Advance Application</p>

          {/* Sample data toggle */}
          <label className="sample-toggle">
            <input
              type="checkbox"
              checked={useSample}
              onChange={e => handleSampleToggle(e.target.checked)}
            />
            <span className="sample-toggle-track">
              <span className="sample-toggle-thumb" />
            </span>
            <span className="sample-toggle-label">Fill with sample data</span>
          </label>

          {/* Progress bar */}
          <div className="progress-wrap">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="progress-label">{filledCount}/{totalCount} fields filled</span>
          </div>
        </header>

        {/* ── Form ── */}
        <main className="gpf-main">
          <div className="gpf-form">
            {sections.map((section, si) => (
              <section key={section.title} className="gpf-section">
                <div className="section-header">
                  <span className="section-icon">{section.icon}</span>
                  <div>
                    <span className="section-step">Section {si + 1}</span>
                    <h2 className="section-title">{section.title}</h2>
                  </div>
                </div>
                <div className="gpf-grid">
                  {section.fields.map(({ key, label, placeholder, span }) => (
                    <div key={key} className={`gpf-field${span ? ' span-full' : ''}`}>
                      <label htmlFor={key}>{label}</label>
                      <input
                        id={key}
                        type="text"
                        value={formData[key]}
                        placeholder={placeholder}
                        onChange={e => handleChange(key, e.target.value)}
                        autoComplete="off"
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}

            {error && (
              <div className="gpf-error">
                <span>⚠️</span> {error}
              </div>
            )}

            <div className="gpf-footer">
              <p className="footer-note">
                ℹ️ All fields are optional — only filled fields will appear in the PDF.
              </p>
              <button
                type="button"
                className="gpf-submit"
                disabled={loading}
                onClick={() => setShowConfirm(true)}
              >
                {loading
                  ? <><span className="spinner" /> Generating…</>
                  : <><span>⬇</span> Download Filled PDF</>
                }
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
