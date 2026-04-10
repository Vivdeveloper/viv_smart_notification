/* viv_smart_notification.js */

frappe.provide('viv_smart_notification');

viv_smart_notification.Popup = class {
    constructor() {
        this.make();
        this.bind_events();
    }

    make() {
        if ($('#vsn-popup-container').length) return;

        this.wrapper = $(`
            <div id="vsn-popup-container" class="vsn-overlay" style="display: none;">
                <div class="vsn-modal">
                    <div class="vsn-close">&times;</div>
                    <div class="vsn-modal-mask"></div>
                    <div class="vsn-bump">
                        <div class="vsn-bell-wrapper">
                            <div class="vsn-bell">🔔</div>
                            <div class="vsn-badge" id="vsn-count">1</div>
                        </div>
                    </div>
                    <div class="vsn-content">
                        <h2 class="vsn-title"><span id="vsn-title-count">1</span> New Notification<span id="vsn-title-s"></span></h2>
                        <p class="vsn-text" id="vsn-message">You have new unseen notifications waiting for you.</p>
                        <button class="vsn-btn" id="vsn-view-btn">View Details &rarr;</button>
                    </div>
                </div>
            </div>
        `).appendTo(document.body);
    }

    bind_events() {
        this.wrapper.find('.vsn-close').on('click', () => this.hide());
        
        this.wrapper.find('.vsn-view-btn, .vsn-btn').on('click', () => {
            this.hide();
            // Open user's notifications or navigate
            frappe.set_route('List', 'Notification Log');
        });
    }

    show(options) {
        options = options || {};
        let count = options.count || 1;
        let message = options.message || "You have unseen notifications waiting for your review.";
        
        $('#vsn-count').text(count);
        $('#vsn-title-count').text(count);
        $('#vsn-title-s').text(count > 1 ? 's' : '');
        $('#vsn-message').text(message);

        this.wrapper.fadeIn(200);
    }

    hide() {
        this.wrapper.fadeOut(200);
    }
};

$(document).ready(() => {
    // Instantiate popup single instance
    frappe.vsn_popup = new viv_smart_notification.Popup();

    // Hook into Frappe's realtime notification event
    if (frappe.realtime) {
        frappe.realtime.on('notification', (data) => {
            // When a real-time notification comes, display our beautiful global popup
            let current_count = frappe.boot.user_info ? frappe.boot.user_info.unread_messages : 1;
            
            // Try to extract a message if we have specific notification data
            let msg = data && data.subject ? data.subject : "You have received a new notification in the system. Click below to view the details.";
            
            frappe.vsn_popup.show({
                count: 1, 
                message: msg
            });
        });
    }
});
