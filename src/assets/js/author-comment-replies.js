(function () {
  var list = document.querySelector("[data-author-comment-list]");
  var status = document.querySelector("[data-author-status]");
  var empty = document.querySelector("[data-author-empty]");
  if (!list || !status || !empty) return;

  function setStatus(message, error) {
    status.textContent = message || "";
    status.classList.toggle("is-error", Boolean(error));
  }

  function dateLabel(value) {
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleString(undefined, {
      year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
    });
  }

  async function api(method, body) {
    var response = await fetch("/editor/api/comments", {
      method: method,
      headers: body ? { "Content-Type": "application/json" } : {},
      credentials: "same-origin",
      cache: "no-store",
      body: body ? JSON.stringify(body) : undefined,
    });
    var data = await response.json().catch(function () { return {}; });
    if (!response.ok) throw new Error(data.error || "The request could not be completed.");
    return data;
  }

  function renderReply(reply) {
    var item = document.createElement("li");
    var label = document.createElement("strong");
    label.textContent = "Author reply · ";
    var time = document.createElement("time");
    time.dateTime = reply.createdAt;
    time.textContent = dateLabel(reply.createdAt);
    var body = document.createElement("div");
    body.textContent = reply.body;
    item.append(label, time, body);
    return item;
  }

  function renderComment(comment, replies) {
    var item = document.createElement("li");
    item.className = "author-comment-card";
    var meta = document.createElement("div");
    meta.className = "author-comment-meta";
    var name = document.createElement("strong");
    name.textContent = comment.displayName || "Anonymous reader";
    var time = document.createElement("time");
    time.dateTime = comment.createdAt;
    time.textContent = dateLabel(comment.createdAt);
    meta.append(name, time);

    var body = document.createElement("p");
    body.textContent = comment.body;
    var article = document.createElement("a");
    article.href = "/posts/" + encodeURIComponent(comment.postSlug) + "/#article-comments";
    article.textContent = "View article discussion →";
    item.append(meta, body, article);

    if (replies.length) {
      var replyList = document.createElement("ol");
      replyList.className = "author-reply-list";
      replyList.setAttribute("aria-label", "Existing author replies");
      replies.forEach(function (reply) { replyList.appendChild(renderReply(reply)); });
      item.appendChild(replyList);
    }

    var form = document.createElement("form");
    form.className = "author-reply-form";
    var fieldId = "author-reply-" + comment.id;
    var label = document.createElement("label");
    label.htmlFor = fieldId;
    label.textContent = "Reply as Bloogsite Editorial Team";
    var textarea = document.createElement("textarea");
    textarea.id = fieldId;
    textarea.name = "body";
    textarea.minLength = 3;
    textarea.maxLength = 2000;
    textarea.required = true;
    textarea.placeholder = "Write a helpful reply…";
    var button = document.createElement("button");
    button.className = "button primary-btn";
    button.type = "submit";
    button.textContent = "Post reply";
    form.append(label, textarea, button);
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!textarea.value.trim()) return;
      button.disabled = true;
      setStatus("Posting your reply…");
      try {
        await api("POST", {
          postSlug: comment.postSlug,
          parentCommentId: comment.id,
          body: textarea.value,
        });
        textarea.value = "";
        await loadComments("Your reply has been posted.");
      } catch (error) {
        setStatus(error.message, true);
        button.disabled = false;
      }
    });
    item.appendChild(form);
    return item;
  }

  async function loadComments(message) {
    try {
      var data = await api("GET");
      var comments = data.comments || [];
      var roots = comments.filter(function (comment) { return !comment.parentCommentId; });
      var repliesByParent = new Map();
      comments.filter(function (comment) { return Boolean(comment.parentCommentId); }).forEach(function (reply) {
        var replies = repliesByParent.get(reply.parentCommentId) || [];
        replies.push(reply);
        repliesByParent.set(reply.parentCommentId, replies);
      });
      list.replaceChildren();
      roots.forEach(function (comment) {
        list.appendChild(renderComment(comment, repliesByParent.get(comment.id) || []));
      });
      empty.hidden = roots.length > 0;
      setStatus(message || "");
    } catch (error) {
      setStatus(error.message || "Comments could not be loaded.", true);
    }
  }

  loadComments();
})();
