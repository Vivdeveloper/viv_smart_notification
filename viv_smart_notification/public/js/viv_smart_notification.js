/* viv_smart_notification.js */

frappe.provide("viv_smart_notification");

viv_smart_notification.show_notification_popup = function (options) {
	options = options || {};
	const count = options.count || 1;
	const message = options.message || __("You have unseen notifications waiting for your review.");

	if (frappe.msg_dialog && frappe.msg_dialog.$wrapper && frappe.msg_dialog.$wrapper.is(":visible")) {
		frappe.msg_dialog.hide();
	}

	frappe.msgprint({
		title: __("Notification"),
		message: `
		<div style="font-size: 13px; line-height: 1.5;">
			<div style="font-weight: 600; margin-bottom: 6px;">
				${count} ${__("new notification")}${count > 1 ? "s" : ""}
			</div>
			<div>${frappe.utils.escape_html(message)}</div>
		</div>
	`,
		primary_action: {
			label: __("View Details"),
			action: () => {
				if (frappe.msg_dialog) frappe.msg_dialog.hide();
				frappe.set_route("List", "Notification Log");
			},
		},
	});
};

$(document).ready(() => {
	if (frappe.realtime) {
		frappe.realtime.on("notification", (data) => {
			const msg =
				data && data.subject
					? data.subject
					: __("You have received a new notification in the system. Click below to view the details.");

			viv_smart_notification.show_notification_popup({
				count: 1,
				message: msg,
			});
		});
	}
});
