"use client";
import { useState } from "react";

export default function ProfileForm() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("driver@fleet.com");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function validate() {
    if (!name.trim()) return "Name is required.";
    if (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Valid email is required.";
    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess("Profile updated successfully!");
    }, 1200);
  }

  return (
    <section aria-labelledby="profile-heading" className="w-full max-w-md mx-auto">
      <h1 id="profile-heading" className="text-2xl font-extrabold mb-4 tracking-tight">Edit Profile</h1>
      <form onSubmit={handleSubmit} className="glass rounded-xl shadow-lg p-6 flex flex-col gap-4" aria-describedby={error ? "profile-error" : undefined}>
        <div>
          <label htmlFor="name" className="block mb-1 font-medium">Name</label>
          <input
            id="name"
            type="text"
            className="input w-full"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            {...(error && !name.trim() ? { 'aria-invalid': 'true' } : {})}
            aria-describedby={error && !name.trim() ? "profile-error" : undefined}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block mb-1 font-medium">Email</label>
          <input
            id="email"
            type="email"
            className="input w-full"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            {...(error && (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) ? { 'aria-invalid': 'true' } : {})}
            aria-describedby={error && (!email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) ? "profile-error" : undefined}
            placeholder="Email address"
          />
        </div>
        {error && <div id="profile-error" className="text-danger text-sm mb-2">{error}</div>}
        {success && <div className="text-success text-sm mb-2">{success}</div>}
  <button type="submit" className="btn btn-primary w-full" disabled={loading} {...(loading ? { 'aria-busy': 'true' } : {})}>
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </section>
  );
}
