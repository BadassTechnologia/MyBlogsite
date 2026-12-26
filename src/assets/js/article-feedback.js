(function () {
  var root = document.querySelector("[data-feedback]");
  if (!root) return;

  var slug = root.getAttribute("data-post-slug");
  var status = root.querySelector("[data-feedback-status]");
  var form = root.querySelector("[data-comment-form]");
  var commentInput = root.querySelector("[name='body']");
  var nameInput = root.querySelector("[name='displayName']");
  var commentList = root.querySelector("[data-comment-list]");
  var emptyState = root.querySelector("[data-comment-empty]");
  var loveButton = root.querySelector("[data-action='like']");
  var shareButton = root.querySelector("[data-action='share']");
  var submitButton = root.querySelector(".comment-submit");
  var turnstileContainer = root.querySelector("[data-turnstile]");
  var turnstilePreviewNote = root.querySelector("[data-turnstile-preview-note]");
  var turnstileId = null;
  var turnstileToken = "";
  var busy = false;

  if (!slug || !status || !form) return;

  function setStatus(message, error) {
    status.textContent = message || "";
    status.classList.toggle("is-error", Boolean(error));
  }

  function updateCounts(counts) {
    ["likes", "shares", "comments"].forEach(function (name) {
      document.querySelectorAll("[data-count-" + name + "]").forEach(function (node) {
        node.textContent = Number(counts[name] || 0).toLocaleString();
      });
    });
  }

  function setLiked(liked) {
    loveButton.setAttribute("aria-pressed", String(Boolean(liked)));
    loveButton.classList.toggle("is-active", Boolean(liked));
  }

  function renderComment(comment) {
    var item = document.createElement("li");
    item.className = comment.parentCommentId ? "comment-item comment-reply" : "comment-item";
    if (comment.id) item.dataset.commentId = comment.id;

    var header = document.createElement("div");
    header.className = "comment-item-header";
    var author = document.createElement("strong");
    author.textContent = comment.displayName || "Anonymous reader";
    if (comment.authorRole === "author") {
      var badge = document.createElement("span");
      badge.className = "comment-author-badge";
      badge.textContent = "Author reply";
      author.append(" ", badge);
    }
    var date = document.createElement("time");
    date.dateTime = comment.createdAt;
    var parsedDate = new Date(comment.createdAt);
    date.textContent = Number.isNaN(parsedDate.getTime())
      ? "Just now"
      : parsedDate.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
    header.append(author, date);

    var body = document.createElement("p");
    body.textContent = comment.body || "";
    item.append(header, body);
    return item;
  }

  function renderComments(comments) {
    commentList.replaceChildren();
    var roots = new Map();
    (comments || []).forEach(function (comment) {
      if (!comment.parentCommentId) {
        var rootItem = renderComment(comment);
        roots.set(comment.id, rootItem);
        commentList.appendChild(rootItem);
      } else {
        var parent = roots.get(comment.parentCommentId);
        if (!parent) return;
        var replies = parent.querySelector(":scope > .comment-replies");
        if (!replies) {
          replies = document.createElement("ol");
          replies.className = "comment-replies";
          replies.setAttribute("aria-label", "Replies");
          parent.appendChild(replies);
        }
        replies.appendChild(renderComment(comment));
      }
    });
    emptyState.hidden = Boolean((comments || []).length);
  }

  async function request(action, extra) {
    var response = await fetch("/api/feedback/" + encodeURIComponent(slug), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(Object.assign({ action: action }, extra || {})),
    });
    var data = await response.json().catch(function () { return {}; });
    if (!response.ok) throw new Error(data.error || "Feedback could not be saved. Please try again.");
    return data;
  }

  function updateSubmitState() {
    submitButton.disabled = busy || !turnstileToken || commentInput.value.trim().length < 3;
  }

  function loadTurnstile(siteKey) {
    if (!siteKey || !turnstileContainer) {
      setStatus("Comments are temporarily unavailable while site protection is configured.", true);
      return;
    }

    function renderWidget() {
      if (!window.turnstile || turnstileId !== null) return;
      turnstileId = window.turnstile.render(turnstileContainer, {
        sitekey: siteKey,
        callback: function (token) {
          turnstileToken = token;
          updateSubmitState();
          setStatus("");
        },
        "expired-callback": function () {
          turnstileToken = "";
          updateSubmitState();
          setStatus("Please complete the security check again.", true);
        },
        "error-callback": function () {
          turnstileToken = "";
          updateSubmitState();
          setStatus("The security check could not load. Please refresh and try again.", true);
        },
      });
    }

    if (window.turnstile) {
      renderWidget();
      return;
    }

    var script = document.querySelector("script[data-turnstile-script]");
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.setAttribute("data-turnstile-script", "true");
      document.head.appendChild(script);
    }
    script.addEventListener("load", renderWidget, { once: true });
    script.addEventListener("error", function () {
      setStatus("The security check could not load. Please refresh and try again.", true);
    }, { once: true });
  }

  function floatHearts() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var layer = document.querySelector("[data-heart-fx]");
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "feedback-heart-layer";
      layer.setAttribute("data-heart-fx", "true");
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }

    for (var i = 0; i < 9; i += 1) {
      var heart = document.createElement("span");
      heart.className = "feedback-floating-heart";
      heart.textContent = i % 3 === 0 ? "💜" : "♥";
      heart.style.setProperty("--heart-left", (8 + Math.random() * 84) + "vw");
      heart.style.setProperty("--heart-delay", (Math.random() * 0.35) + "s");
      heart.style.setProperty("--heart-size", (14 + Math.random() * 18) + "px");
      layer.appendChild(heart);
      heart.addEventListener("animationend", function (event) {
        event.currentTarget.remove();
      }, { once: true });
    }
  }

  async function load() {
    try {
      var configResponse = await fetch("/api/feedback/config", { credentials: "same-origin", cache: "no-store" });
      var config = await configResponse.json().catch(function () {
        var error = new Error("Feedback API is not running in this static preview.");
        error.name = "FeedbackApiUnavailable";
        throw error;
      });
      if (!configResponse.ok || !config.feedbackEnabled) {
        throw new Error("Article feedback is not available yet. Please try again later.");
      }
      if (config.commentsEnabled) {
        loadTurnstile(config.siteKey);
      } else {
        setStatus("Comments are temporarily unavailable while site protection is configured.", true);
      }

      var response = await fetch("/api/feedback/" + encodeURIComponent(slug), { credentials: "same-origin", cache: "no-store" });
      var data = await response.json();
      if (!response.ok) throw new Error(data.error || "Article feedback is unavailable right now.");
      updateCounts(data.counts || {});
      renderComments(data.comments || []);
      setLiked(data.liked);
      loveButton.disabled = false;
      shareButton.disabled = false;
    } catch (error) {
      loveButton.disabled = true;
      shareButton.disabled = true;
      if (error.name === "FeedbackApiUnavailable" && turnstilePreviewNote) {
        turnstilePreviewNote.hidden = false;
        setStatus("This local preview is showing the feedback layout. Likes, shares, comments, and counts connect when the Cloudflare Pages Functions runtime is running.");
      } else {
        setStatus(error.message || "Article feedback is unavailable right now.", true);
      }
    }
  }

  loveButton.disabled = true;
  shareButton.disabled = true;

  loveButton.addEventListener("click", async function () {
    if (busy) return;
    busy = true;
    loveButton.disabled = true;
    try {
      var data = await request("like");
      updateCounts(data.counts || {});
      setLiked(data.liked);
      if (data.liked) floatHearts();
      setStatus(data.liked ? "Thanks for showing this article some love." : "Your reaction was removed.");
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      busy = false;
      loveButton.disabled = false;
    }
  });

  shareButton.addEventListener("click", async function () {
    if (busy) return;
    var shareData = { title: document.title, url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        setStatus("Article link copied. Share it wherever you like.");
      } else {
        setStatus("Your browser cannot share or copy the link here. Copy the address from your browser.", true);
        return;
      }
      var data = await request("share");
      updateCounts(data.counts || {});
      if (navigator.share) setStatus("Thanks for sharing this article.");
    } catch (error) {
      if (error && error.name === "AbortError") return;
      setStatus(error.message || "The link could not be shared.", true);
    }
  });

  commentInput.addEventListener("input", updateSubmitState);
  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (busy || !turnstileToken) return;
    busy = true;
    updateSubmitState();
    try {
      var data = await request("comment", {
        displayName: nameInput.value,
        body: commentInput.value,
        turnstileToken: turnstileToken,
      });
      commentList.prepend(renderComment(data.comment));
      emptyState.hidden = true;
      updateCounts(data.counts || {});
      commentInput.value = "";
      nameInput.value = "";
      turnstileToken = "";
      if (window.turnstile && turnstileId !== null) window.turnstile.reset(turnstileId);
      setStatus("Your comment has been posted.");
    } catch (error) {
      setStatus(error.message, true);
      turnstileToken = "";
      if (window.turnstile && turnstileId !== null) window.turnstile.reset(turnstileId);
    } finally {
      busy = false;
      updateSubmitState();
    }
  });

  load();
})();
