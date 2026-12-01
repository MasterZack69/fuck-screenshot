import Gettext from 'gettext';

import {Extension, InjectionManager} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as MessageTray from 'resource:///org/gnome/shell/ui/messageTray.js';

const SCREENSHOT_TITLES = [
    // GNOME 46-50
    'Screenshot captured',
    // GNOME 51+
    'Screenshot Captured',
];

const SCREENSHOT_SOURCES = [
    // GNOME 46-50
    'Screenshot',
    // GNOME 51+ (shared with screencasts)
    'Screen Capture',
];

export default class FuckScreenshotExtension extends Extension {
    enable() {
        this._injectionManager = new InjectionManager();

        const expectedTitles = new Set(
            SCREENSHOT_TITLES.flatMap(title => [
                title,
                Gettext.dgettext('gnome-shell', title),
            ])
        );
        const expectedSources = new Set(
            SCREENSHOT_SOURCES.flatMap(source => [
                source,
                Gettext.dgettext('gnome-shell', source),
            ])
        );

        this._injectionManager.overrideMethod(
            MessageTray.Source.prototype,
            'addNotification',
            originalAddNotification => {
                return function (notification) {
                    const isScreenshotNotification =
                        expectedSources.has(this.title) &&
                        expectedTitles.has(notification?.title);

                    if (isScreenshotNotification) {
                        notification?.destroy(
                            MessageTray.NotificationDestroyedReason.DISMISSED
                        );
                        if (!this._inDestruction && this.notifications?.length === 0)
                            this.destroy();
                        return;
                    }

                    return originalAddNotification.call(this, notification);
                };
            }
        );
    }

    disable() {
        this._injectionManager?.clear();
        this._injectionManager = null;
    }
}
