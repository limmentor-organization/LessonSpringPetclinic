$(function() {

	let todos = [];

	/* =========================
	   タイトルバリデーション
	   ========================= */

	function validateTitle(showError) {

		const title = $("#titleInput").val().trim();

		if (title === "") {

			if (showError) {
				$("#errorMsg").text("空文字は禁止です");
			} else {
				$("#errorMsg").text("");
			}

			$("#addBtn").prop("disabled", true);

			return false;
		}

		$("#errorMsg").text("");
		$("#addBtn").prop("disabled", false);

		return true;
	}


	/* =========================
	   Title入力時
	   ========================= */

	$("#titleInput").on("input", function() {
		validateTitle(true);
	});


	/* =========================
	   Todo追加
	   ========================= */

	$("#addBtn").on("click", function() {

		if (!validateTitle(true)) {
			return;
		}

		const title = $("#titleInput").val().trim();

		// Todo追加時は未完了
		todos.push({
			title: title,
			completed: false
		});

		$("#titleInput").val("");

		validateTitle(true);

		render();
	});


	/* =========================
	   Todo一覧表示
	   ========================= */

	function render() {

		const filter = $("#statusFilter").val();

		$("#todoList").empty();

		todos
			.filter(todo => {

				// Completed表示中なら、
				// 追加した未完了Todoを表示しない
				if (filter === "completed") {
					return todo.completed;
				}

				return true;
			})
			.forEach(todo => {

				const li = $("<li>");

				const title = $("<span>")
					.text(todo.title)
					.addClass("todo-title");

				li.append(title);

				$("#todoList").append(li);
			});
	}


	/* =========================
	   初期表示
	   ========================= */

	validateTitle(false);

	render();

});