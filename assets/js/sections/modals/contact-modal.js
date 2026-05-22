const CONTACT_MODAL_HTML = `
  <div id="contactModal" class="fixed inset-0 z-[100] hidden bg-slate-900/80 backdrop-blur-sm transition-opacity duration-300 opacity-0 flex items-center justify-center p-4 sm:p-8" aria-modal="true" role="dialog">
    <div class="modal-content w-full max-w-md base-card flex flex-col scale-95 transition-transform duration-300" id="contactContent" onclick="event.stopPropagation()">
      <div class="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
        <h3 class="text-lg font-bold font-mono text-slate-800 dark:text-slate-100 flex items-center gap-2"><i class="fas fa-envelope text-brand-500"></i> Send Message</h3>
        <button onclick="closeModal('contactModal')" class="text-slate-500 hover:text-brand-600 dark:hover:text-brand-500 text-xl focus:outline-none transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" aria-label="Close Modal"><i class="fas fa-times"></i></button>
      </div>
      <div class="p-6">
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-6">Type your message below. It will open in your default email client ready to send!</p>
        <div class="space-y-4">
          <div>
            <label class="block text-[10px] text-slate-500 dark:text-slate-500 uppercase tracking-wider font-mono font-bold mb-1.5">Subject</label>
            <input type="text" id="modalSubject" oninput="updateMailtoLink()" value="Hello from your Portfolio!" class="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-brand-500 dark:focus:border-brand-400 transition-colors">
          </div>
          <div>
            <label class="block text-[10px] text-slate-500 dark:text-slate-500 uppercase tracking-wider font-mono font-bold mb-1.5">Message</label>
            <textarea id="modalBody" rows="5" oninput="updateMailtoLink()" class="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-brand-500 dark:focus:border-brand-400 transition-colors resize-none">Hi Vaibhav,&#10;&#10;I was looking at your portfolio and wanted to connect!&#10;&#10;</textarea>
          </div>
          <a id="mailtoLink" href="mailto:professorauggie@gmail.com?subject=Hello%20from%20your%20Portfolio!&body=Hi%20Vaibhav,%0A%0AI%20was%20looking%20at%20your%20portfolio%20and%20wanted%20to%20connect!%0A%0A" target="_blank" rel="noopener noreferrer" onclick="setTimeout(()=>closeModal('contactModal'), 300)" class="w-full bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600 text-white font-mono font-medium text-sm py-3 rounded-lg transition-all hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2 group mt-2 cursor-pointer"><i class="fas fa-paper-plane group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i> Open Email Client</a>
        </div>
      </div>
    </div>
  </div>
`;

function renderContactModal() {
  const target = document.getElementById('contact-modal');
  if (target) target.innerHTML = CONTACT_MODAL_HTML;
}