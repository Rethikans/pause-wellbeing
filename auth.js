// Supabase email authentication for MindEase.
// Configure supabase-config.js before enabling registration or login.
(function () {
  const overlay = document.getElementById("accountOverlay");
  const openButton = document.getElementById("accountOpen");
  const closeButton = document.getElementById("accountClose");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const loginTab = document.getElementById("showLogin");
  const registerTab = document.getElementById("showRegister");
  const message = document.getElementById("accountMessage");
  const signedInPanel = document.getElementById("signedInPanel");
  const resetForm = document.getElementById("resetForm");
  const identity = document.getElementById("accountIdentity");
  const logoutButton = document.getElementById("logoutButton");
  const forgotButton = document.getElementById("forgotPassword");
  const config = window.MINDEASE_SUPABASE_CONFIG || {};
  let client = null;
  let configured = Boolean(config.url && config.anonKey &&
    !config.url.includes("YOUR_") && !config.anonKey.includes("YOUR_"));

  function say(text) { message.textContent = text; }
  function showDialog() { overlay.hidden = false; }
  function hideDialog() { overlay.hidden = true; }
  function showMode(mode) {
    const registering = mode === "register";
    loginForm.hidden = registering;
    registerForm.hidden = !registering;
    resetForm.hidden = true;
    signedInPanel.hidden = true;
    loginTab.classList.toggle("selected", !registering);
    registerTab.classList.toggle("selected", registering);
    document.getElementById("accountTitle").textContent = registering ? "Create your account" : "Welcome back";
    say(configured ? "Your account is managed securely by Supabase." : "Account setup is not finished yet. The project owner must configure Supabase before login and registration can work.");
  }
  function displaySession(session) {
    const signedIn = Boolean(session && session.user);
    loginForm.hidden = signedIn;
    registerForm.hidden = signedIn;
    resetForm.hidden = true;
    document.querySelector(".account-tabs").hidden = signedIn;
    signedInPanel.hidden = !signedIn;
    if (signedIn) {
      identity.textContent = "Signed in as " + (session.user.email || "your account") + ".";
      openButton.textContent = "My account";
      say("You are signed in. Your app entries are still stored locally on this device and are not cloud-synced.");
    } else {
      document.querySelector(".account-tabs").hidden = false;
      openButton.textContent = "Login / Register";
    }
  }

  openButton.addEventListener("click", showDialog);
  closeButton.addEventListener("click", hideDialog);
  overlay.addEventListener("click", event => { if (event.target === overlay) hideDialog(); });
  loginTab.addEventListener("click", () => showMode("login"));
  registerTab.addEventListener("click", () => showMode("register"));

  if (configured && window.supabase && window.supabase.createClient) {
    client = window.supabase.createClient(config.url, config.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    client.auth.getSession().then(({ data, error }) => {
      if (error) say("Could not check your session. Please try again.");
      displaySession(data && data.session);
    });
    client.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        loginForm.hidden = true;
        registerForm.hidden = true;
        signedInPanel.hidden = true;
        document.querySelector(".account-tabs").hidden = true;
        resetForm.hidden = false;
        document.getElementById("accountTitle").textContent = "Reset your password";
        showDialog();
        say("Enter a new password for your account.");
      } else {
        displaySession(session);
      }
    });
  } else {
    say("Setup required: add your Supabase Project URL and public key in supabase-config.js. No password is saved by this app.");
  }

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!client) { say("Login is not active yet. The project owner must finish Supabase setup first."); return; }
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    say("Signing in…");
    const { error } = await client.auth.signInWithPassword({ email, password });
    say(error ? "Login failed: " + error.message : "Login successful.");
  });

  registerForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!client) { say("Registration is not active yet. The project owner must finish Supabase setup first."); return; }
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("registerConfirm").value;
    if (password !== confirm) { say("The passwords do not match."); return; }
    if (password.length < 8) { say("Please use a password with at least 8 characters."); return; }
    say("Creating your account…");
    const { data, error } = await client.auth.signUp({
      email, password,
      options: { data: { full_name: name }, emailRedirectTo: window.location.origin + window.location.pathname }
    });
    if (error) say("Registration failed: " + error.message);
    else if (data.session) say("Your account is ready. Welcome to MindEase.");
    else say("Registration received. Check your email for the confirmation link before logging in.");
  });

  forgotButton.addEventListener("click", async () => {
    if (!client) { say("Password reset becomes available after Supabase setup."); return; }
    const email = document.getElementById("loginEmail").value.trim();
    if (!email) { say("Enter your email address first, then choose Forgot password."); return; }
    say("Sending password reset email…");
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + window.location.pathname
    });
    say(error ? "Could not send reset email: " + error.message : "If an account exists for that email, a password reset link has been sent.");
  });

  resetForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!client) return;
    const password = document.getElementById("newPassword").value;
    const confirm = document.getElementById("confirmNewPassword").value;
    if (password.length < 8) { say("Please use a password with at least 8 characters."); return; }
    if (password !== confirm) { say("The passwords do not match."); return; }
    say("Updating your password…");
    const { error } = await client.auth.updateUser({ password });
    if (error) say("Could not update password: " + error.message);
    else {
      resetForm.reset();
      resetForm.hidden = true;
      say("Your password has been updated. You can now use MindEase.");
      displaySession((await client.auth.getSession()).data.session);
    }
  });

  logoutButton.addEventListener("click", async () => {
    if (!client) return;
    const { error } = await client.auth.signOut();
    say(error ? "Logout failed: " + error.message : "You have been logged out.");
  });

  showMode("login");
})();
