import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FaArrowRight, FaCopy, FaDownload, FaMoon, FaPause, FaPhone, FaPlay,
  FaSearch, FaSun, FaTimes, FaWhatsapp,
} from "react-icons/fa";
import {
  EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE, PHONE_HREF, RESUME_URL, WHATSAPP_HREF,
} from "../data/portfolioData";

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  theme,
  onToggleTheme,
  motionPaused,
  onToggleMotion,
  onCopyEmail,
  onCopyPhone,
  onCopySummary,
  onOpenResume,
}) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");

  const commands = useMemo(
    () => [
      { id: "home", group: "Navigate", label: "Go to Hero / Top", action: () => onNavigate("home") },
      { id: "ai-lab", group: "Navigate", label: "Open Live Engineering & AI Lab", action: () => onNavigate("prompt-lab") },
      { id: "skills", group: "Navigate", label: "Explore Tech Stack & Skills", action: () => onNavigate("skills") },
      { id: "projects", group: "Navigate", label: "Browse Selected Projects", action: () => onNavigate("projects") },
      { id: "experience", group: "Navigate", label: "View Career Experience", action: () => onNavigate("experience") },
      { id: "contact", group: "Navigate", label: "Jump to Contact Form", action: () => onNavigate("contact") },
      { id: "open-resume", group: "Recruiter", label: "Open Interactive Resume Sheet", action: onOpenResume },
      { id: "copy-summary", group: "Recruiter", label: "Copy 30-Sec Resume Summary", icon: FaCopy, action: onCopySummary },
      { id: "copy-email", group: "Contact", label: `Copy Email (${EMAIL})`, icon: FaCopy, action: onCopyEmail },
      { id: "copy-phone", group: "Contact", label: `Copy Phone (${PHONE})`, icon: FaCopy, action: onCopyPhone },
      {
        id: "call",
        group: "Contact",
        label: `Call Mahesh (${PHONE})`,
        icon: FaPhone,
        action: () => { window.location.href = PHONE_HREF; },
      },
      {
        id: "whatsapp",
        group: "Contact",
        label: "Message on WhatsApp",
        icon: FaWhatsapp,
        action: () => window.open(WHATSAPP_HREF, "_blank", "noopener,noreferrer"),
      },
      {
        id: "resume",
        group: "Actions",
        label: "Download Resume (PDF)",
        icon: FaDownload,
        action: () => window.open(RESUME_URL, "_blank", "noopener,noreferrer"),
      },
      {
        id: "github",
        group: "Links",
        label: "Open GitHub (@Mahesh0227)",
        action: () => window.open(GITHUB_URL, "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        action: () => window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer"),
      },
      {
        id: "theme",
        group: "Preferences",
        label: `Switch to ${theme === "dark" ? "Light Frost" : "Dark Obsidian"} Theme`,
        icon: theme === "dark" ? FaSun : FaMoon,
        action: onToggleTheme,
      },
      {
        id: "motion",
        group: "Preferences",
        label: motionPaused ? "Resume Background Animations" : "Pause Background Animations",
        icon: motionPaused ? FaPlay : FaPause,
        action: onToggleMotion,
      },
    ],
    [onNavigate, onCopyEmail, onCopyPhone, onCopySummary, onOpenResume, theme, onToggleTheme, motionPaused, onToggleMotion]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setQuery("");
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      setTimeout(() => inputRef.current?.focus(), 30);
    } else if (!open && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [onClose]);

  const run = (cmd) => {
    dialogRef.current?.close();
    cmd.action();
  };

  return (
    <dialog
      ref={dialogRef}
      className="cmd-dialog"
      aria-label="Command palette"
      {...{ closedby: "any" }}
    >
      <div className="cmd-inner">
        <div className="cmd-search">
          <FaSearch aria-hidden="true" />
          <label htmlFor="cmd-palette-input" className="visually-hidden">
            Search commands
          </label>
          <input
            ref={inputRef}
            id="cmd-palette-input"
            type="text"
            placeholder="Search sections, call/email, copy summary…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="round-btn sm-round"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close command palette"
          >
            <FaTimes />
          </button>
        </div>

        <ul className="cmd-list" role="listbox" aria-label="Available commands">
          {filtered.length === 0 ? (
            <li className="cmd-empty">No matching commands found.</li>
          ) : (
            filtered.map((cmd) => {
              const Icon = cmd.icon || FaArrowRight;
              return (
                <li key={cmd.id}>
                  <button type="button" className="cmd-item" onClick={() => run(cmd)}>
                    <span className="cmd-ico" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="cmd-label">{cmd.label}</span>
                    <span className="cmd-group mono">{cmd.group}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </dialog>
  );
}
