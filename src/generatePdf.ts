import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export interface GPFFormData {
  // Page 1 - Cover letter
  schoolName: string;
  designation: string;
  employeeName: string;
  gpfAccountNo: string;
  schoolUdiseId: string;
  headmasterName: string;
  headmasterMobile: string;
  clerkName: string;
  clerkMobile: string;
  applicationDate: string;
  advancePurpose: string;

  // Page 5 - Main application
  dateOfBirth: string;
  dateOfJoining: string;
  retirementDate: string;
  totalService: string;
  basicSalary: string;
  balanceInAccount: string;
  amountRequested: string;
  totalInstallments: string;
  bankName: string;
  bankBranch: string;

  // Page 6 - Personal details
  mobile: string;
  panCard: string;
  aadhaar: string;
  employeeShalarth: string;
  bankAccountNo: string;
  ifscCode: string;
}

// PDF coordinate system: origin is bottom-left, y increases upward

export async function generateGPFPdf(formData: GPFFormData): Promise<Uint8Array> {
  const response = await fetch('/GPF_NR _Format.pdf');
  const existingPdfBytes = await response.arrayBuffer();

  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const pages = pdfDoc.getPages();

  const white = rgb(1, 1, 1);
  const black = rgb(0, 0, 0);

  // Erase existing sample text with a white rect, then draw new value
  // erase: x, y = bottom-left of rect; w, h = dimensions to cover
  const field = (
    pageIndex: number,
    text: string,
    x: number, y: number,   // text draw position
    ex: number, ey: number, // erase rect bottom-left
    ew: number, eh: number, // erase rect size
    size = 9
  ) => {
    pages[pageIndex].drawRectangle({ x: ex, y: ey, width: ew, height: eh, color: white });
    if (text) pages[pageIndex].drawText(text, { x, y, size, font: helvetica, color: black });
  };

  // ── PAGE 1 (index 0) ──────────────────────────────────────────────
  // schoolName: original at x=116,y=453 w=225 h=16
  field(0, formData.schoolName,      116, 453,  116, 448, 230, 20);
  // designation after schoolName: x=383,y=453
  field(0, formData.designation,     383, 453,  383, 448, 100, 20);
  // employeeName: x=57,y=347 w=84
  field(0, formData.employeeName,     57, 347,   57, 342, 230, 20);
  // designation at x=186,y=347
  field(0, formData.designation,     186, 347,  186, 342, 100, 20);
  // gpfAccountNo: x=380,y=347
  field(0, formData.gpfAccountNo,    380, 347,  380, 342, 100, 20);
  // advancePurpose: x=255,y=324
  field(0, formData.advancePurpose,  255, 324,  255, 319, 100, 22);
  // schoolUdiseId: x=282,y=163
  field(0, formData.schoolUdiseId,   282, 163,  282, 158, 150, 20);
  // headmasterName: x=295,y=135 (श्री + blank)
  field(0, formData.headmasterName,  295, 135,  295, 130, 200, 20);
  // headmasterMobile: x=295,y=119
  field(0, formData.headmasterMobile,295, 119,  295, 114, 150, 20);
  // clerkName: x=295,y=102
  field(0, formData.clerkName,       295, 102,  295,  97, 200, 20);
  // clerkMobile: x=295,y=85
  field(0, formData.clerkMobile,     295,  85,  295,  80, 150, 20);
  // applicationDate: blank area after "दिनांक" x=200,y=434
  field(0, formData.applicationDate, 200, 434,  200, 429, 150, 20);

  // ── PAGE 2 (index 1) ──────────────────────────────────────────────
  // employeeName: x=321,y=257 w=84
  field(1, formData.employeeName,    321, 257,  321, 252, 230, 20);
  // designation: x=443,y=257
  field(1, formData.designation,     443, 257,  443, 252, 100, 20);
  // applicationDate: x=120,y=372
  field(1, formData.applicationDate, 120, 372,  120, 367, 150, 20);

  // ── PAGE 5 (index 4) ──────────────────────────────────────────────
  // employeeName: x=367,y=688 w=84
  field(4, formData.employeeName,      367, 688,  367, 683, 230, 20);
  // designation: x=399,y=669
  field(4, formData.designation,       399, 669,  399, 664, 120, 20);
  // dateOfBirth: x=380,y=649 w=64
  field(4, formData.dateOfBirth,       380, 649,  380, 644, 100, 20);
  // dateOfJoining: x=380,y=618 w=64
  field(4, formData.dateOfJoining,     380, 618,  380, 613, 100, 20);
  // retirementDate: x=380,y=587 w=64
  field(4, formData.retirementDate,    380, 587,  380, 582, 100, 20);
  // totalService: x=367,y=559 "25 वर्ष"
  field(4, formData.totalService,      367, 559,  367, 554, 100, 20);
  // basicSalary: x=378,y=530
  field(4, formData.basicSalary,       378, 530,  367, 525, 100, 22);
  // gpfAccountNo: x=367,y=500
  field(4, formData.gpfAccountNo,      367, 500,  367, 495, 100, 20);
  // balanceInAccount: x=378,y=473
  field(4, formData.balanceInAccount,  378, 473,  367, 468, 100, 22);
  // amountRequested: x=378,y=441
  field(4, formData.amountRequested,   378, 441,  367, 436, 100, 22);
  // totalInstallments (purpose area): x=398,y=411 — erase "ना-परतावा गृहकर्ज परतफेड"
  field(4, formData.totalInstallments, 398, 411,  398, 406, 150, 22);
  // max eligible amount: x=378,y=302
  field(4, formData.amountRequested,   378, 302,  367, 297, 100, 22);
  // bankName: x=367,y=253
  field(4, formData.bankName,          367, 253,  367, 248, 200, 20);
  // bankBranch: x=367,y=225
  field(4, formData.bankBranch,        367, 225,  367, 220, 200, 20);
  // employeeName signature area: x=426,y=151
  field(4, formData.employeeName,      426, 151,  426, 146, 150, 20);
  // designation: x=460,y=132
  field(4, formData.designation,       460, 132,  460, 127, 100, 20);

  // ── PAGE 6 (index 5) ──────────────────────────────────────────────
  // employeeName: x=355,y=714 w=94
  field(5, formData.employeeName,      355, 714,  355, 709, 230, 20);
  // designation: x=356,y=688 w=44
  field(5, formData.designation,       356, 688,  356, 683, 120, 20);
  // dateOfBirth: x=331,y=657 w=64
  field(5, formData.dateOfBirth,       331, 657,  331, 652, 100, 20);
  // dateOfJoining: x=331,y=627 w=64
  field(5, formData.dateOfJoining,     331, 627,  331, 622, 100, 20);
  // retirementDate: x=330,y=595 w=64
  field(5, formData.retirementDate,    330, 595,  330, 590, 100, 20);
  // gpfAccountNo: x=317,y=568
  field(5, formData.gpfAccountNo,      317, 568,  317, 563, 100, 20);
  // mobile: x=317,y=539 w=70
  field(5, formData.mobile,            317, 539,  317, 534, 120, 20);
  // panCard: x=317,y=512
  field(5, formData.panCard,           317, 512,  317, 507, 100, 20);
  // aadhaar: x=317,y=484 w=91
  field(5, formData.aadhaar,           317, 484,  317, 479, 130, 20);
  // employeeShalarth: x=317,y=458
  field(5, formData.employeeShalarth,  317, 458,  317, 453, 130, 20);
  // schoolUdiseId: x=317,y=432 w=78
  field(5, formData.schoolUdiseId,     317, 432,  317, 427, 120, 20);
  // bankName: x=303,y=382
  field(5, formData.bankName,          303, 382,  303, 377, 200, 20);
  // bankBranch: x=333,y=354
  field(5, formData.bankBranch,        333, 354,  333, 349, 200, 20);
  // bankAccountNo: x=303,y=324 w=106
  field(5, formData.bankAccountNo,     303, 324,  303, 319, 150, 20);
  // ifscCode: x=303,y=298 w=81
  field(5, formData.ifscCode,          303, 298,  303, 293, 120, 20);

  return pdfDoc.save();
}
