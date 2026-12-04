import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import API from "@/api/axios";
import { useApp } from "@/context/AppContext";
import SkillFlowMark from "@/components/landing/SkillFlowMark";

type FooterLinkItem = {
  label: string;
  to: string;
  anchor?: boolean;
  requiresAuth?: boolean;
};

const footerGroups: { title: string; links: FooterLinkItem[] }[] = [
  {
    title: "About SkillFlow",
    links: [
      { label: "About SkillFlow", to: "#top", anchor: true },
      { label: "Community", to: "/community", requiresAuth: true },
      { label: "Discussions", to: "/community", requiresAuth: true },
      { label: "Reviews", to: "/users", requiresAuth: true },
      { label: "Questions", to: "#faqs", anchor: true },
    ],
  },
  {
    title: "Product links",
    links: [
      { label: "Explore skills", to: "#explore-skills", anchor: true },
      { label: "Skill exchange", to: "/requests", requiresAuth: true },
      { label: "Study Planner", to: "/study-planner", requiresAuth: true },
      { label: "AI", to: "/ai", requiresAuth: true },
      { label: "Dashboard", to: "/home", requiresAuth: true },
    ],
  },
];

function LandingFooter({ onOpenLogin }: { onOpenLogin?: () => void }) {
  const { currentUser, addToast } = useApp();
  const navigate = useNavigate();
  const [issueText, setIssueText] = useState("");
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [isSubmittingIssue, setIsSubmittingIssue] = useState(false);

  const openIssueModal = () => {
    if (!currentUser) {
      addToast("Please log in to send an issue to admin.", "info");
      if (onOpenLogin) onOpenLogin();
      else navigate("/", { state: { authModal: "login" } });
      return;
    }

    setIsIssueModalOpen(true);
  };

  const closeIssueModal = () => {
    if (isSubmittingIssue) return;
    setIsIssueModalOpen(false);
    setIssueText("");
  };

  const submitIssue = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const reason = issueText.trim();

    if (reason.length < 10) {
      addToast("Please describe the issue in at least 10 characters.", "error");
      return;
    }

    try {
      setIsSubmittingIssue(true);
      await API.post("/reports", { targetType: "platform", reason });
      addToast("Issue sent to admin.", "success");
      setIsIssueModalOpen(false);
      setIssueText("");
    } catch (error: any) {
      addToast(error.response?.data?.message || "Failed to send issue.", "error");
    } finally {
      setIsSubmittingIssue(false);
    }
  };

  return (
    <footer id="landing-footer" className="resend-footer">
      <div className="resend-footer-shell">
        <div className="landing-footer-top">
          <div className="landing-footer-brand-block">
            <Link to="/" className="resend-footer-logo">
              <SkillFlowMark className="landing-brand-mark" />
              <span>SkillFlow</span>
            </Link>
            <h2>Share what you know.<br />Learn something new.</h2>
          </div>

          <nav className="landing-footer-groups" aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div className="landing-footer-group" key={group.title}>
                <h3>{group.title}</h3>
                <div>
                  {group.links.map((link) => {
                    if (link.requiresAuth && !currentUser && onOpenLogin) {
                      return (
                        <button
                          key={link.label}
                          type="button"
                          className="landing-footer-link"
                          onClick={onOpenLogin}
                        >
                          <span aria-hidden="true">→</span>
                          {link.label}
                        </button>
                      );
                    }

                    const content = <><span aria-hidden="true">→</span>{link.label}</>;
                    return link.anchor ? (
                      <a className="landing-footer-link" href={link.to} key={link.label}>
                        {content}
                      </a>
                    ) : (
                      <Link className="landing-footer-link" to={link.to} key={link.label}>
                        {content}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="landing-footer-spacer" aria-hidden="true" />

        <div className="resend-footer-meta">
          <span>© 2026 SkillFlow</span>
          <div className="landing-footer-meta-links">
            <div className="landing-review-float" aria-label="Report an issue">
              <button type="button" onClick={openIssueModal}>Report an issue</button>
            </div>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <a href="https://portfolio-sage-nine-3nthvpharo.vercel.app/" target="_blank" rel="noreferrer" className="resend-footer-built">
              Built by Harshit
            </a>
          </div>
        </div>
      </div>

      {isIssueModalOpen ? (
        <div className="footer-issue-modal" role="dialog" aria-modal="true" aria-labelledby="footer-issue-title">
          <form className="footer-issue-form" onSubmit={submitIssue}>
            <div className="footer-issue-form-head">
              <div>
                <span className="resend-eyebrow">Admin support</span>
                <h2 id="footer-issue-title">Send your issue</h2>
              </div>
              <button type="button" onClick={closeIssueModal} disabled={isSubmittingIssue}>
                Close
              </button>
            </div>

            <label>
              Issue details
              <textarea
                value={issueText}
                onChange={(event) => setIssueText(event.target.value)}
                placeholder="Describe what happened so admin can review it."
                rows={5}
                maxLength={800}
              />
            </label>

            <div className="footer-issue-actions">
              <span>{issueText.trim().length}/800</span>
              <button
                type="submit"
                className="resend-button resend-button-primary"
                disabled={isSubmittingIssue || issueText.trim().length < 10}
              >
                {isSubmittingIssue ? "Sending..." : "Send issue"}
                <Send size={15} />
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </footer>
  );
}

function Footer({ onOpenLogin }: { onOpenLogin?: () => void }) {
  const location = useLocation();
  return location.pathname === "/" ? <LandingFooter onOpenLogin={onOpenLogin} /> : null;
}

export default Footer;
