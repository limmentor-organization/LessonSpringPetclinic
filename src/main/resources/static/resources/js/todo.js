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

				// Incompleted
				if (filter === "incomplete") {
					return !todo.completed;
				}

				// All
				return true;
			})
			.forEach(todo => {

				const li = $("<li>");

				//Todoステータス変更
				const checkbox = $("<input>")
					.attr("type", "checkbox")
					.prop("checked", todo.completed)
					.on("change", function() {
						//チェック状態をTodoステータスに反映
						todo.completed = $(this).prop("checked");

						render();
					});

				// Todoタイトル
				const title = $("<span>")
					.text(todo.title)
					.addClass("todo-title");

				// 完了済みならcompletedクラスを付ける
				if (todo.completed) {
					title.addClass("completed");
				}

				// 個別削除ボタン
				const deleteButton = $("<button>")
					.text("Delete")
					.addClass("todo-item-delete")
					.on("click", function() {

						// 選択したTodoを削除
						todos = todos.filter(item => item !== todo);

						render();

					});
				li.append(checkbox);
				li.append(title);
				li.append(deleteButton);

				$("#todoList").append(li);
			});
	}

	
	/* =========================
	   完了Todo一括削除
	   ========================= */

	$("#deleteCompletedBtn").on("click", function() {

		// 完了済みTodoを削除
		todos = todos.filter(todo => !todo.completed);

		render();

	});


	/* =========================
	   Todo一覧の表示切り替え
	   ========================= */

	$("#statusFilter").on("change", function() {

		render();

	});

	/* =========================
	   初期表示
	   ========================= */

	validateTitle(false);

	render();

});