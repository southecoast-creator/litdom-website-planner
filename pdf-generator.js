/* Browser PDF generation. jsPDF is loaded from the CDN in index.html. */
(() => {
  'use strict';
  const GOLD = [212,175,55], INK = [11,11,15], CREAM = [255,248,231], MUTED = [105,101,94];
  function buildDocument(brief){
    if(!window.jspdf || !window.jspdf.jsPDF) throw new Error('The PDF library could not be loaded. Connect to the internet and refresh the page.');
    const {jsPDF}=window.jspdf;
    const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
    const pageWidth=doc.internal.pageSize.getWidth(), pageHeight=doc.internal.pageSize.getHeight();
    const margin=19, contentWidth=pageWidth-margin*2;
    let y=0;
    const date=new Intl.DateTimeFormat('en',{day:'numeric',month:'long',year:'numeric'}).format(brief.generatedAt||new Date());
    function addPage(){doc.addPage();y=22;}
    function ensure(height){if(y+height>pageHeight-22)addPage();}
    function footer(){
      const pages=doc.internal.getNumberOfPages();
      for(let p=1;p<=pages;p++){
        doc.setPage(p);doc.setDrawColor(220,214,199);doc.setLineWidth(.25);doc.line(margin,pageHeight-15,pageWidth-margin,pageHeight-15);
        doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(...MUTED);
        doc.text('LITDOM  ·  WEBSITE PROJECT BRIEF',margin,pageHeight-9);
        doc.text(`Page ${p} of ${pages}`,pageWidth-margin,pageHeight-9,{align:'right'});
      }
    }
    // Cover-style document heading, compact enough to leave room for useful answers.
    doc.setFillColor(...INK);doc.rect(0,0,pageWidth,49,'F');
    doc.setTextColor(...GOLD);doc.setFont('helvetica','bold');doc.setFontSize(9);doc.text('L I T D O M   /   L I T E R A T U R E   K I N G D O M',margin,15);
    doc.setTextColor(...CREAM);doc.setFont('helvetica','bold');doc.setFontSize(21);doc.text('Website Project Brief',margin,29);
    doc.setTextColor(226,215,185);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.text('A planning document for your first website',margin,38);
    y=62;
    doc.setTextColor(...MUTED);doc.setFont('helvetica','bold');doc.setFontSize(8);doc.text('PROJECT / BRAND',margin,y);
    doc.setTextColor(30,29,27);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(doc.splitTextToSize(String(brief.brand||'Untitled website project'),contentWidth),margin,y+8);
    doc.setTextColor(...MUTED);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.text(`Generated ${date}`,margin,y+18);
    y+=32;
    doc.setDrawColor(...GOLD);doc.setLineWidth(.7);doc.line(margin,y,pageWidth-margin,y);y+=11;
    brief.sections.forEach((section,index)=>{
      ensure(19);
      doc.setFillColor(246,241,226);doc.roundedRect(margin,y,contentWidth,10,1.5,1.5,'F');
      doc.setTextColor(132,103,26);doc.setFont('helvetica','bold');doc.setFontSize(9);
      doc.text(`${String(index+1).padStart(2,'0')}  ${section.title.toUpperCase()}`,margin+3,y+6.5);
      y+=16;
      if(!section.items.length){doc.setTextColor(...MUTED);doc.setFont('helvetica','italic');doc.setFontSize(9);doc.text('No answers recorded in this section.',margin+1,y);y+=9;return;}
      section.items.forEach(item=>{
        const label=doc.splitTextToSize(String(item.label),contentWidth);
        const answer=doc.splitTextToSize(String(item.value||'—'),contentWidth-2);
        const blockHeight=label.length*4+2+answer.length*4.5+6;
        ensure(blockHeight);
        doc.setTextColor(...MUTED);doc.setFont('helvetica','bold');doc.setFontSize(8);
        doc.text(label,margin+1,y);y+=label.length*4+2;
        doc.setTextColor(35,33,29);doc.setFont('helvetica','normal');doc.setFontSize(9.5);
        doc.text(answer,margin+1,y);y+=answer.length*4.5+6;
        doc.setDrawColor(232,228,218);doc.setLineWidth(.2);doc.line(margin+1,y-3,pageWidth-margin-1,y-3);
      });
      y+=4;
    });
    ensure(24);
    doc.setTextColor(...MUTED);doc.setFont('helvetica','italic');doc.setFontSize(8);
    doc.text('This brief captures your current planning decisions. Review and update it as your website project develops.',margin,y+2,{maxWidth:contentWidth});
    footer();
    return doc;
  }
  function filename(brief){
    const safe=String(brief.brand||'Website').normalize('NFKD').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').slice(0,45)||'Website';
    return `Litdom-${safe}-Website-Project-Brief.pdf`;
  }
  async function download(brief){const doc=buildDocument(brief);doc.save(filename(brief));}
  async function createBlob(brief){return buildDocument(brief).output('blob');}
  window.LitdomPDF={download,createBlob};
})();
