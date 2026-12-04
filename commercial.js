// Small client-side navigation and transparent commercial-plan information.
(function () {
  document.querySelectorAll("[data-open-page]").forEach(button => {
    button.addEventListener("click", () => {
      const page = button.getAttribute("data-open-page");
      document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
      document.querySelectorAll(".nav button").forEach(nav => nav.classList.toggle("on", nav.getAttribute("data-page") === page));
      const target = document.getElementById(page);
      if (target) target.classList.add("active");
    });
  });
  const message = document.getElementById("planMessage");
  function copyDetails(text) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      message.textContent = "Copy is unavailable in this browser. You can refer to the plan details shown above.";
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      message.textContent = "Plan details copied. You can share them with your team or a college contact.";
    }).catch(() => {
      message.textContent = "Could not copy automatically. Please select and copy the plan details above.";
    });
  }
  const student = document.getElementById("studentPlanInfo");
  if (student) student.addEventListener("click", () => copyDetails("MindEase Plus – proposed student plan: ₹99/month or an annual test price around ₹799. Includes expanded sound and relaxation library, additional study-planning tools, personal progress insights and personalisation. Pricing is under validation; payments are not active."));
  const college = document.getElementById("collegePlanInfo");
  if (college) college.addEventListener("click", () => copyDetails("MindEase Campus – proposed college plan: illustrative starting price ₹99 per student/year, with separately quoted pilot packages. Includes premium student access, institutional onboarding, aggregate engagement summaries and wellness campaign resources. Individual mood histories, journals and private chats are not shared with college staff. Pricing is under validation; payments are not active."));
})();
