import os
import re
import glob
import sys
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from PIL import Image
import numpy as np

BASE_DIR = r"d:\PROJECT\berger paints\01_INTERNSHIP_REPORT"
CHAPTERS_DIR = os.path.join(BASE_DIR, "chapters")
APPENDICES_DIR = os.path.join(BASE_DIR, "appendices")
ASSETS_DIR = os.path.join(BASE_DIR, "assets")
OUTPUT_DIR = os.path.join(BASE_DIR, "final_output")

if not os.path.exists(OUTPUT_DIR):
    os.makedirs(OUTPUT_DIR)

DOCX_OUTPUT = os.path.join(OUTPUT_DIR, "Berger_Internship_Report_240_PAGE_MASTER.docx")
DOCX_ROOT_OUTPUT = os.path.join(BASE_DIR, "Berger_Internship_Report_240_PAGE_MASTER.docx")
MD_OUTPUT = os.path.join(OUTPUT_DIR, "FULL_REPORT_240_PAGE_MASTER.md")
MD_ROOT_OUTPUT = os.path.join(BASE_DIR, "FULL_REPORT_240_PAGE_MASTER.md")

print("Initializing 240-Page Master Report Generation with Grouped Chapter Assets...")

def find_asset_file(path_str):
    bname = os.path.basename(path_str)
    # Direct check
    full_p = os.path.normpath(os.path.join(BASE_DIR, path_str.replace('./', '').replace('../', '')))
    if os.path.exists(full_p):
        return full_p
    
    # Recursive search in ASSETS_DIR and subdirectories (chapter_01 to chapter_20)
    for root, dirs, files in os.walk(ASSETS_DIR):
        if bname in files:
            return os.path.join(root, bname)
            
    return None

def set_cell_background(cell, fill_color):
    tcPr = cell._element.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), fill_color)
    tcPr.append(shd)

def set_cell_margins(cell, top=120, bottom=120, left=180, right=180):
    tcPr = cell._element.get_or_add_tcPr()
    tcMar = OxmlElement('w:tcMar')
    for m, val in [('top', top), ('bottom', bottom), ('left', left), ('right', right)]:
        node = OxmlElement(f'w:{m}')
        node.set(qn('w:w'), str(val))
        node.set(qn('w:type'), 'dxa')
        tcMar.append(node)
    tcPr.append(tcMar)

def add_page_number_field(run):
    fldChar1 = OxmlElement('w:fldChar')
    fldChar1.set(qn('w:fldCharType'), 'begin')
    instrText = OxmlElement('w:instrText')
    instrText.set(qn('xml:space'), 'preserve')
    instrText.text = "PAGE"
    fldChar2 = OxmlElement('w:fldChar')
    fldChar2.set(qn('w:fldCharType'), 'separate')
    fldChar3 = OxmlElement('w:fldChar')
    fldChar3.set(qn('w:fldCharType'), 'end')
    run._r.append(fldChar1)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)

def add_numpages_field(run):
    fldChar1 = OxmlElement('w:fldChar')
    fldChar1.set(qn('w:fldCharType'), 'begin')
    instrText = OxmlElement('w:instrText')
    instrText.set(qn('xml:space'), 'preserve')
    instrText.text = "NUMPAGES"
    fldChar2 = OxmlElement('w:fldChar')
    fldChar2.set(qn('w:fldCharType'), 'separate')
    fldChar3 = OxmlElement('w:fldChar')
    fldChar3.set(qn('w:fldCharType'), 'end')
    run._r.append(fldChar1)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)

def add_toc_field(paragraph):
    run = paragraph.add_run()
    fldChar = OxmlElement('w:fldChar')
    fldChar.set(qn('w:fldCharType'), 'begin')
    instrText = OxmlElement('w:instrText')
    instrText.set(qn('xml:space'), 'preserve')
    instrText.text = 'TOC \\o "1-3" \\h \\z \\u'
    fldChar2 = OxmlElement('w:fldChar')
    fldChar2.set(qn('w:fldCharType'), 'separate')
    fldChar3 = OxmlElement('w:fldChar')
    fldChar3.set(qn('w:fldCharType'), 'end')
    run._r.append(fldChar)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)

def clean_markdown_artifacts(text):
    text = re.sub(r'<[^>]+>', '', text)
    text = text.replace('\r', '')
    text = text.replace('&nbsp;', ' ')
    text = text.replace('&amp;', '&')
    text = text.replace('&lt;', '<')
    text = text.replace('&gt;', '>')
    return text

def parse_markdown_line(line):
    pattern = r'(\*\*.*?\*\*|\*.*?\*|`.*?`)'
    parts = re.split(pattern, line)
    runs = []
    for part in parts:
        if not part: continue
        if part.startswith('**') and part.endswith('**'):
            runs.append((part[2:-2], True, False, False))
        elif part.startswith('*') and part.endswith('*'):
            runs.append((part[1:-1], False, True, False))
        elif part.startswith('`') and part.endswith('`'):
            runs.append((part[1:-1], False, False, True))
        else:
            runs.append((part, False, False, False))
    return runs

def is_full_color_image(image_path):
    try:
        im = Image.open(image_path).convert('RGB')
        arr = np.array(im, dtype=float)
        r, g, b = arr[:,:,0], arr[:,:,1], arr[:,:,2]
        diff = np.abs(r - g) + np.abs(g - b) + np.abs(b - r)
        color_px_ratio = np.mean(diff > 10.0)
        mean_diff = np.mean(diff)
        return color_px_ratio >= 0.005 or mean_diff >= 8.0
    except Exception:
        return True

def embed_image_in_doc(doc, caption, path_str):
    full_p = find_asset_file(path_str)
    
    if not full_p or not os.path.exists(full_p):
        print(f"Warning: Image file not found: {path_str}")
        return

    # Exclude Black & White images if any remain
    if not is_full_color_image(full_p):
        print(f"Skipping Black & White image: {os.path.basename(full_p)}")
        return

    try:
        im = Image.open(full_p)
        w_px, h_px = im.size
        aspect = h_px / w_px
        
        max_w_in = 5.5
        max_h_in = 6.5
        
        target_w = max_w_in
        target_h = target_w * aspect
        if target_h > max_h_in:
            target_h = max_h_in
            target_w = target_h / aspect

        p_img = doc.add_paragraph()
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.paragraph_format.space_before = Pt(10)
        p_img.paragraph_format.space_after = Pt(2)
        
        run_img = p_img.add_run()
        run_img.add_picture(full_p, width=Inches(target_w))

        if caption:
            p_cap = doc.add_paragraph()
            p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p_cap.paragraph_format.space_before = Pt(2)
            p_cap.paragraph_format.space_after = Pt(10)
            p_cap.paragraph_format.keep_with_next = True
            
            r_cap = p_cap.add_run(clean_markdown_artifacts(caption))
            r_cap.font.name = 'Times New Roman'
            r_cap.font.size = Pt(10)
            r_cap.font.italic = True
            r_cap.font.bold = True
            r_cap.font.color.rgb = RGBColor(70, 70, 70)
        
        print(f"Embedded Full Color Image: {os.path.basename(full_p)}")
    except Exception as e:
        print(f"Error embedding image {full_p}: {e}")

def process_markdown_file(doc, file_path, md_lines_accumulator):
    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()

    content = content.replace('cl# Chapter 9:', '# Chapter 9:')
    
    md_lines_accumulator.append(content)
    md_lines_accumulator.append("\n\n<div style='page-break-after: always;'></div>\n\n")

    lines = content.split('\n')
    in_code_block = False
    code_lines = []
    in_table = False
    table_rows = []

    def flush_table():
        nonlocal in_table, table_rows
        if not in_table or not table_rows:
            return
        
        num_cols = max(len(r) for r in table_rows)
        table = doc.add_table(rows=len(table_rows), cols=num_cols)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER

        for row_idx, r_data in enumerate(table_rows):
            row = table.rows[row_idx]
            is_header = (row_idx == 0)
            bg_color = "003366" if is_header else ("F4F6F9" if row_idx % 2 == 1 else "FFFFFF")
            
            for col_idx in range(num_cols):
                cell = row.cells[col_idx]
                cell_text = r_data[col_idx] if col_idx < len(r_data) else ""
                cell_text = clean_markdown_artifacts(cell_text.strip())
                
                cell.paragraphs[0].text = ""
                p = cell.paragraphs[0]
                p.paragraph_format.space_before = Pt(3)
                p.paragraph_format.space_after = Pt(3)
                p.paragraph_format.line_spacing = 1.15
                
                runs = parse_markdown_line(cell_text)
                for txt, bold, italic, code in runs:
                    run = p.add_run(txt)
                    run.font.name = 'Times New Roman'
                    run.font.size = Pt(10)
                    run.font.bold = bold or is_header
                    run.font.italic = italic
                    if is_header:
                        run.font.color.rgb = RGBColor(255, 255, 255)
                    else:
                        run.font.color.rgb = RGBColor(34, 34, 34)

                set_cell_background(cell, bg_color)
                set_cell_margins(cell, top=100, bottom=100, left=140, right=140)

        doc.add_paragraph()
        in_table = False
        table_rows = []

    def flush_code():
        nonlocal in_code_block, code_lines
        if not code_lines:
            in_code_block = False
            return
        code_text = '\n'.join(code_lines)
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(6)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.left_indent = Inches(0.2)
        p.paragraph_format.right_indent = Inches(0.2)
        
        run = p.add_run(code_text)
        run.font.name = 'Courier New'
        run.font.size = Pt(9.0)
        run.font.color.rgb = RGBColor(40, 40, 40)
        
        in_code_block = False
        code_lines = []

    for line in lines:
        stripped = line.strip()

        if stripped.startswith('```'):
            if in_code_block:
                flush_code()
            else:
                if in_table: flush_table()
                in_code_block = True
                code_lines = []
            continue

        if in_code_block:
            code_lines.append(line)
            continue

        img_match = re.match(r'^!\[(.*?)\]\((.*?)\)', stripped)
        if img_match:
            if in_table: flush_table()
            cap, img_p = img_match.groups()
            embed_image_in_doc(doc, cap, img_p)
            continue

        if stripped.startswith('|') and stripped.endswith('|'):
            if re.match(r'^\|[\s\:\-]+\|', stripped):
                continue
            row_cells = [c for c in stripped.split('|')[1:-1]]
            if not in_table:
                in_table = True
                table_rows = []
            table_rows.append(row_cells)
            continue
        else:
            if in_table:
                flush_table()

        if not stripped:
            continue

        if stripped.startswith('# '):
            p = doc.add_paragraph(clean_markdown_artifacts(stripped[2:]), style='Heading 1')
            p.paragraph_format.keep_with_next = True
            p.paragraph_format.page_break_before = True
        elif stripped.startswith('## '):
            p = doc.add_paragraph(clean_markdown_artifacts(stripped[3:]), style='Heading 2')
            p.paragraph_format.keep_with_next = True
        elif stripped.startswith('### '):
            p = doc.add_paragraph(clean_markdown_artifacts(stripped[4:]), style='Heading 3')
            p.paragraph_format.keep_with_next = True
        elif stripped.startswith('#### '):
            p = doc.add_paragraph(clean_markdown_artifacts(stripped[5:]), style='Heading 4')
            p.paragraph_format.keep_with_next = True
        elif stripped.startswith('- ') or stripped.startswith('* '):
            p = doc.add_paragraph(style='List Bullet')
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(3)
            p.paragraph_format.line_spacing = 1.4
            runs = parse_markdown_line(clean_markdown_artifacts(stripped[2:]))
            for txt, bold, italic, code in runs:
                r = p.add_run(txt)
                r.font.name = 'Times New Roman'
                r.font.size = Pt(12)
                r.font.bold = bold
                r.font.italic = italic
        elif re.match(r'^\d+\.\s', stripped):
            content_part = re.sub(r'^\d+\.\s', '', stripped)
            p = doc.add_paragraph(style='List Number')
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(3)
            p.paragraph_format.line_spacing = 1.4
            runs = parse_markdown_line(clean_markdown_artifacts(content_part))
            for txt, bold, italic, code in runs:
                r = p.add_run(txt)
                r.font.name = 'Times New Roman'
                r.font.size = Pt(12)
                r.font.bold = bold
                r.font.italic = italic
        elif stripped.startswith('$$') and stripped.endswith('$$'):
            eq_text = stripped[2:-2].strip()
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(8)
            p.paragraph_format.space_after = Pt(8)
            r = p.add_run(eq_text)
            r.font.name = 'Times New Roman'
            r.font.size = Pt(12)
            r.font.italic = True
            r.font.bold = True
            r.font.color.rgb = RGBColor(0, 51, 102)
        elif stripped.startswith('> '):
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Inches(0.3)
            p.paragraph_format.right_indent = Inches(0.3)
            p.paragraph_format.space_before = Pt(6)
            p.paragraph_format.space_after = Pt(6)
            runs = parse_markdown_line(clean_markdown_artifacts(stripped[2:]))
            for txt, bold, italic, code in runs:
                r = p.add_run(txt)
                r.font.name = 'Times New Roman'
                r.font.size = Pt(11)
                r.font.italic = True
                r.font.color.rgb = RGBColor(50, 50, 50)
        else:
            p = doc.add_paragraph()
            runs = parse_markdown_line(clean_markdown_artifacts(stripped))
            for txt, bold, italic, code in runs:
                r = p.add_run(txt)
                r.font.name = 'Times New Roman'
                r.font.size = Pt(12)
                r.font.bold = bold
                r.font.italic = italic
                if code:
                    r.font.name = 'Courier New'
                    r.font.size = Pt(10)

    if in_table: flush_table()
    if in_code_block: flush_code()

def build_full_report():
    doc = docx.Document()
    
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    normal_style = doc.styles['Normal']
    normal_style.font.name = 'Times New Roman'
    normal_style.font.size = Pt(12)
    normal_style.font.color.rgb = RGBColor(0x22, 0x22, 0x22)
    normal_style.paragraph_format.line_spacing = 1.50
    normal_style.paragraph_format.space_after = Pt(6)
    normal_style.paragraph_format.space_before = Pt(0)
    normal_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

    colors = {
        1: RGBColor(0, 51, 102),
        2: RGBColor(26, 77, 128),
        3: RGBColor(44, 94, 138),
        4: RGBColor(50, 50, 50)
    }
    sizes = {1: Pt(18), 2: Pt(14), 3: Pt(12.5), 4: Pt(12)}

    for i in range(1, 5):
        h_name = f'Heading {i}'
        if h_name in doc.styles:
            h_style = doc.styles[h_name]
            h_style.font.name = 'Times New Roman'
            h_style.font.size = sizes[i]
            h_style.font.bold = True
            h_style.font.color.rgb = colors[i]
            h_style.paragraph_format.keep_with_next = True
            if i == 1:
                h_style.paragraph_format.space_before = Pt(18)
                h_style.paragraph_format.space_after = Pt(8)
            elif i == 2:
                h_style.paragraph_format.space_before = Pt(12)
                h_style.paragraph_format.space_after = Pt(6)
            else:
                h_style.paragraph_format.space_before = Pt(8)
                h_style.paragraph_format.space_after = Pt(4)

    md_accumulator = []

    # COVER PAGE LOGOS
    p_logos = doc.add_paragraph()
    p_logos.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_logos.paragraph_format.space_before = Pt(12)
    p_logos.paragraph_format.space_after = Pt(18)
    
    ju_logo_p = find_asset_file("ju_real_logo.png")
    berger_logo_p = find_asset_file("berger_logo_real.png")
    
    if ju_logo_p and os.path.exists(ju_logo_p):
        r_ju = p_logos.add_run()
        r_ju.add_picture(ju_logo_p, width=Inches(1.8))
        p_logos.add_run("          ")
    if berger_logo_p and os.path.exists(berger_logo_p):
        r_b = p_logos.add_run()
        r_b.add_picture(berger_logo_p, width=Inches(2.2))

    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_p.paragraph_format.space_before = Pt(12)
    title_p.paragraph_format.space_after = Pt(8)
    r_t = title_p.add_run("SUMMER INDUSTRIAL TRAINING REPORT")
    r_t.font.name = 'Times New Roman'
    r_t.font.size = Pt(24)
    r_t.font.bold = True
    r_t.font.color.rgb = RGBColor(0, 51, 102)

    sub_p = doc.add_paragraph()
    sub_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    sub_p.paragraph_format.space_after = Pt(16)
    r_s = sub_p.add_run("Plant Processes and Manufacturing Operations at\nBerger Paints India Limited, Rishra Facility")
    r_s.font.name = 'Times New Roman'
    r_s.font.size = Pt(15)
    r_s.font.bold = True
    r_s.font.color.rgb = RGBColor(26, 77, 128)

    date_p = doc.add_paragraph()
    date_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    date_p.paragraph_format.space_after = Pt(20)
    r_d = date_p.add_run("Training Period: June – July 2026")
    r_d.font.name = 'Times New Roman'
    r_d.font.size = Pt(12)
    r_d.font.italic = True

    sup_p = doc.add_paragraph()
    sup_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    sup_p.paragraph_format.space_after = Pt(18)
    r_sp = sup_p.add_run("Under the supervision of\nMr. Amitava Chowdhury\nProduction Manager, Berger Paints India Ltd., Rishra")
    r_sp.font.name = 'Times New Roman'
    r_sp.font.size = Pt(11.5)
    r_sp.font.bold = True

    auth_p = doc.add_paragraph()
    auth_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    auth_p.paragraph_format.space_after = Pt(24)
    auth_text = (
        "Prepared by Team Jadavpur University:\n\n"
        "SOURISH SENAPATI (Roll: 0023010301035)\n"
        "SNEHALI SADHUKHAN (Roll: 002310301122)\n"
        "ANKIT JHA (Roll: 002310301086)\n"
        "SHUBHAM SARKAR (Roll: 002310301104)\n"
        "TRISHA DEBNATH (Roll: 002310301132)\n\n"
        "Department of Chemical Engineering\n"
        "Jadavpur University, Kolkata, West Bengal"
    )
    r_au = auth_p.add_run(auth_text)
    r_au.font.name = 'Times New Roman'
    r_au.font.size = Pt(11)

    doc.add_page_break()

    # Dynamic TOC Section
    toc_p = doc.add_paragraph("Table of Contents", style='Heading 1')
    toc_p.paragraph_format.keep_with_next = True
    add_toc_field(doc.add_paragraph())
    doc.add_page_break()

    # List of Figures
    lof_p = doc.add_paragraph("List of Primary Color Process Flow Diagrams & System Schematics", style='Heading 1')
    lof_p.paragraph_format.keep_with_next = True

    figures_list = [
        ("Figure 1.1", "Historical Revenue Growth (Berger Paints India)", "Chapter 1"),
        ("Figure 4.3", "X-Bar Control Chart for Alkyd Acid Value", "Chapter 4"),
        ("Figure 5.2", "Effluent Treatment Plant Process Flow Diagram", "Chapter 5"),
        ("Figure 7.1", "HSD Shear Stress Distribution", "Chapter 7"),
        ("Figure 7.4", "Putty Manufacturing Process Flow Diagram", "Chapter 7"),
        ("Figure 8.3", "Emulsion Plant Process Flow Diagram", "Chapter 8"),
        ("Figure 12.1", "Floating Roof Tank Vapor Pressure Physics", "Chapter 12"),
        ("Figure 12.2", "Pump Cavitation and NPSHa/NPSHr curves", "Chapter 12"),
        ("Figure 13.1", "Oracle OPM MRP Generation Architecture", "Chapter 13"),
        ("Figure 13.2", "Network Lead Time Optimisation (o9 Solutions)", "Chapter 13"),
        ("Figure 13.3", "Enterprise Digital Architecture", "Chapter 13"),
        ("Figure 14.1", "LOPA Onion Ring Model", "Chapter 14"),
        ("Figure 14.2", "Xylene Flammability Triangle", "Chapter 14"),
        ("Figure 14.3", "Pressure Relief Valve PFD", "Chapter 14"),
        ("Figure 15.2", "Statistical Downgrade Economics", "Chapter 15"),
        ("Figure 16.1", "Polymer Modified Mortar Matrix", "Chapter 16")
    ]

    for fig_id, fig_title, fig_chap in figures_list:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3)
        p.paragraph_format.space_after = Pt(3)
        r1 = p.add_run(f"• {fig_id}: ")
        r1.bold = True
        r1.font.color.rgb = RGBColor(0, 51, 102)
        r2 = p.add_run(f"{fig_title} ")
        r3 = p.add_run(f"({fig_chap})")
        r3.italic = True
        r3.font.color.rgb = RGBColor(100, 100, 100)

    doc.add_paragraph()
    lot_p = doc.add_paragraph("List of Primary Process Data Tables", style='Heading 1')
    lot_p.paragraph_format.keep_with_next = True

    tables_list = [
        ("Table 1.1", "Rishra Facility Monthly Production & Intermediate Capacities", "Chapter 1"),
        ("Table 2.1", "Standard Raw Material Specifications & Solvents", "Chapter 2"),
        ("Table 3.1", "Process Safety Risk Matrix & OSHA 1910.119 Compliance", "Chapter 3"),
        ("Table 4.1", "QC Testing Parameters, Instrument Specs & Acceptance Norms", "Chapter 4"),
        ("Table 5.1", "ETP Influent vs. Effluent Discharge Limits (WBPCB Norms)", "Chapter 5"),
        ("Table 6.1", "Alkyd Synthesis Thermodynamic & Kinetic Operating Parameters", "Chapter 6"),
        ("Table 7.1", "Solvent Paint Viscosity, Dispersion Grinding & Flash Point Data", "Chapter 7"),
        ("Table 8.1", "Emulsion Polymerization Batch Formulation & Particle Size Specs", "Chapter 8"),
        ("Table 9.1", "CIE L*a*b* Tolerances and Colorant Strength Specifications", "Chapter 9"),
        ("Table 11.1", "ISO 9001, 14001, and 45001 Integrated Audit Schedule & Norms", "Chapter 11"),
        ("Table 14.1", "HAZOP Node Analysis for Thermic Fluid & Reactor Systems", "Chapter 14"),
        ("Table 15.1", "Operational Troubleshooting Matrix & Concession Log Protocol", "Chapter 15")
    ]

    for tbl_id, tbl_title, tbl_chap in tables_list:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(3)
        p.paragraph_format.space_after = Pt(3)
        r1 = p.add_run(f"• {tbl_id}: ")
        r1.bold = True
        r1.font.color.rgb = RGBColor(0, 51, 102)
        r2 = p.add_run(f"{tbl_title} ")
        r3 = p.add_run(f"({tbl_chap})")
        r3.italic = True
        r3.font.color.rgb = RGBColor(100, 100, 100)

    doc.add_page_break()

    # Section Headers & Footers
    new_section = doc.sections[-1]
    header = new_section.header
    header.is_linked_to_previous = False
    hp = header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hrun = hp.add_run("Berger Paints India Limited — Summer Industrial Training Report (Rishra Facility)")
    hrun.font.name = 'Times New Roman'
    hrun.font.size = Pt(8.5)
    hrun.font.color.rgb = RGBColor(120, 120, 120)

    footer = new_section.footer
    footer.is_linked_to_previous = False
    fp = footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    frun1 = fp.add_run("Department of Chemical Engineering, Jadavpur University   |   Page ")
    frun1.font.name = 'Times New Roman'
    frun1.font.size = Pt(9)
    frun1.font.color.rgb = RGBColor(100, 100, 100)
    add_page_number_field(fp.add_run())
    frun2 = fp.add_run(" of ")
    frun2.font.name = 'Times New Roman'
    frun2.font.size = Pt(9)
    frun2.font.color.rgb = RGBColor(100, 100, 100)
    add_numpages_field(fp.add_run())

    # Process All Chapters
    chapter_files = sorted(glob.glob(os.path.join(CHAPTERS_DIR, "*.md")))
    for cf in chapter_files:
        base_name = os.path.basename(cf)
        if base_name in ["00_0_front_matter.md", "00_table_of_contents.md"]:
            continue
        print(f"Processing Chapter: {base_name}...")
        process_markdown_file(doc, cf, md_accumulator)

    # Process Appendices
    appendix_files = sorted(glob.glob(os.path.join(APPENDICES_DIR, "*.md")))
    for af in appendix_files:
        base_name = os.path.basename(af)
        print(f"Processing Appendix: {base_name}...")
        process_markdown_file(doc, af, md_accumulator)

    # Subject Index
    doc.add_page_break()
    idx_p = doc.add_paragraph("Comprehensive Subject & Terminology Index", style='Heading 1')
    idx_p.paragraph_format.keep_with_next = True

    index_items = [
        ("Alkyd Resin Synthesis & Polymerization Kinetics", "Chapter 2, Chapter 6, Appendix D"),
        ("Anionic & Non-Ionic Surfactant Emulsification", "Chapter 8, Chapter 9"),
        ("Application Engineering & Film Defect Analysis", "Chapter 18"),
        ("Azeotropic Distillation (Xylene-Water System)", "Chapter 6, Appendix D"),
        ("Bead Mills & Sub-Micron Pigment Wetting", "Chapter 7, Chapter 9"),
        ("Binder Selection & Latex Coalescence Mechanics", "Chapter 1, Chapter 8"),
        ("Biological Effluent Treatment (Activated Sludge)", "Chapter 5"),
        ("Casson Rheology & Yield Stress Engineering", "Chapter 4, Chapter 18, Appendix D"),
        ("CIE L*a*b* Tristimulus Colorimetry", "Chapter 9"),
        ("Colorant Plant & Automatic POS Tinting Circuits", "Chapter 9"),
        ("Concession Management & Non-Conforming Products", "Chapter 15"),
        ("Construction Chemicals Division & Admixtures", "Chapter 16"),
        ("Critical Pigment Volume Concentration (CPVC)", "Chapter 8, Appendix D"),
        ("Dowtherm A Thermic Fluid System", "Chapter 1, Chapter 6"),
        ("Effluent Treatment Plant (ETP) Operations", "Chapter 5"),
        ("Enterprise Resource Planning (Oracle OPM Integration)", "Chapter 13"),
        ("High-Speed Dispersers (HSD) & Sawtooth Impellers", "Chapter 2, Chapter 7, Chapter 8"),
        ("Industrial Safety, Hazard Control & SHE", "Chapter 3, Chapter 14"),
        ("ISO 9001:2015, ISO 14001:2015 & ISO 45001:2018", "Chapter 11"),
        ("LOPA (Layer of Protection Analysis)", "Chapter 14"),
        ("MES Nexus & SCADA Systems", "Chapter 13"),
        ("Neural Color Engine & AI Shade Matching", "Chapter 13"),
        ("Physical Security & Red Team Audit Assessment", "Chapter 10"),
        ("Pigment Volume Concentration (PVC) Optimization", "Chapter 8, Appendix D"),
        ("Process Safety Management (OSHA 1910.119)", "Chapter 3, Chapter 14"),
        ("Quality Control Protocols & Viscometry", "Chapter 4"),
        ("Raw Material Supply Chain & Vendor Quality", "Chapter 17"),
        ("Resin Reactor Limpet Coil Heat Transfer", "Chapter 6, Appendix D"),
        ("Solvent Storage Tank Farm & Static Bonding", "Chapter 3, Chapter 7"),
        ("Styrene Monomer Emergency Runaway Protocols", "Chapter 3, Appendix D"),
        ("Thermopac 20 Lac kcal/hr Heater Unit", "Chapter 1, Chapter 6"),
        ("Titration Protocols (Acid Value & Hydroxyl Value)", "Chapter 4, Chapter 6"),
        ("Vapor-Liquid Equilibrium (Antoine Derivations)", "Chapter 6, Appendix D"),
        ("Water-Based Paints & Emulsion Manufacturing", "Chapter 8"),
        ("Xylene Reflux & Solvent Recovery", "Chapter 6, Chapter 7")
    ]

    index_table = doc.add_table(rows=len(index_items) + 1, cols=2)
    index_table.alignment = WD_TABLE_ALIGNMENT.CENTER

    hdr_cells = index_table.rows[0].cells
    hdr_cells[0].text = "Subject / Technical Term"
    hdr_cells[1].text = "Referenced Chapters & Appendices"
    for cell in hdr_cells:
        set_cell_background(cell, "003366")
        set_cell_margins(cell, top=100, bottom=100, left=150, right=150)
        p = cell.paragraphs[0]
        for r in p.runs:
            r.font.name = 'Times New Roman'
            r.font.bold = True
            r.font.color.rgb = RGBColor(255, 255, 255)

    for i, (term, ref) in enumerate(index_items):
        row_cells = index_table.rows[i+1].cells
        row_cells[0].text = term
        row_cells[1].text = ref
        bg = "F4F6F9" if i % 2 == 1 else "FFFFFF"
        for c_idx, cell in enumerate(row_cells):
            set_cell_background(cell, bg)
            set_cell_margins(cell, top=80, bottom=80, left=120, right=120)
            p = cell.paragraphs[0]
            p.paragraph_format.line_spacing = 1.0
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(2)
            for r in p.runs:
                r.font.name = 'Times New Roman'
                r.font.size = Pt(10)
                if c_idx == 0:
                    r.font.bold = True

    print("Saving Master Docx File...")
    doc.save(DOCX_OUTPUT)
    doc.save(DOCX_ROOT_OUTPUT)
    print(f"Docx saved successfully to:\n  - {DOCX_OUTPUT}\n  - {DOCX_ROOT_OUTPUT}")

    print("Saving Master Markdown File...")
    full_md_content = "".join(md_accumulator)
    with open(MD_OUTPUT, 'w', encoding='utf-8') as f:
        f.write(full_md_content)
    with open(MD_ROOT_OUTPUT, 'w', encoding='utf-8') as f:
        f.write(full_md_content)
    print(f"Markdown saved successfully to:\n  - {MD_OUTPUT}\n  - {MD_ROOT_OUTPUT}")

if __name__ == "__main__":
    build_full_report()
