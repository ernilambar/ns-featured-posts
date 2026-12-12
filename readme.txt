=== NS Featured Posts ===

Contributors: nilambar
Donate link: https://www.nilambar.net/2014/07/ns-featured-posts-wordpress-plugin.html
Tags: post, custom, meta, featured, featured-post
Requires at least: 6.0
Tested up to: 7.2
Stable tag: 4.1.0
Requires PHP: 7.4
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

A plugin for making posts, pages, or custom post types featured. Users can enable/disable Featured flags for selected post types.

== Description ==

<h3>NS Featured Posts</h3>This plugin adds checkboxes for each list item. You can easily check/uncheck the Featured flag. Checking the Featured will set the meta value **yes** for meta key **_is_ns_featured_post**. You can choose which post types you want Featured functionality from plugin settings.

= Using in theme =

This plugin only sets/unsets the meta key for assigned posts. You need to implement it in your theme to get Featured functionality.

Example:


`$query = new WP_Query( array( 'meta_key' => '_is_ns_featured_post', 'meta_value' => 'yes' ) );`


This will fetch the list of posts that are checked as Featured.

**Want to see how this can be used in a Page Template?**
[Click this link to see an example](https://gist.github.com/ernilambar/ad31b89b459e954fc950)


== Installation ==

= Using The WordPress Dashboard =

1. Navigate to the 'Add New' Plugin Dashboard
1. Select 'ns-featured-posts.zip' from your computer
1. Upload
1. Activate the plugin on the WordPress Plugin Dashboard
1. Place the 'NS Featured Posts Widget' into a Widget area through the 'Appearance -> Widgets' menu in WordPress.

= Using FTP =

1. Extract 'ns-featured-posts.zip' to your computer
1. Upload the 'ns-featured-posts' directory to your 'wp-content/plugins' directory
1. Activate the plugin on the WordPress Plugins dashboard
1. Place the 'NS Featured Posts Widget' into a Widget area through the 'Appearance -> Widgets' menu in WordPress.

== Frequently Asked Questions ==

= Does this support custom post types? =

Yes. It supports custom post types also. From the Settings page( Settings -> NS Featured Posts), you can enable/disable custom post types for featured.

== Screenshots ==

1. Admin Settings page
2. Example of featured in Post listing

== Changelog ==

= 4.1.0 - 2026-12-08 =
* Changed: Featuring a post requires editing others' posts; Authors and Contributors can no longer feature posts
* Fixed: Add permission and post validation in the AJAX handler
* Fixed: Show the featured toggle to Editors and site admins on multisite
* Fixed: Trashed posts no longer count toward the featured limit
* Fixed: Enforce the featured limit and radio mode on the server
* Fixed: Restrict the blog feed AJAX endpoint to admins
* Fixed: Featured toggle for custom post types without meta capability mapping
* Fixed: False limit error when saving an already featured post
* Fixed: Random order in the featured posts widget

= 4.0.0 - 2026-09-02 =
* Changed: Require PHP 7.4
* Changed: WordPress 7.1 compatibility

= 3.0.1 - 2025-09-10 =
* Changed: WordPress compatibility

= 3.0.0 - 2024-07-30 =
* Changed: Require PHP 7.2 and WordPress 6.0
* Changed: Major code refactoring
* Changed: Update dependencies

= 2.0.13 - 2024-05-17 =
* Fixed: PHP 8.3 notice

= 2.0.12 - 2024-05-16 =
* Added: Blueprint

= 2.0.11 - 2024-05-15 =
* Fixed: URLs

= 2.0.10 - 2023-05-23 =
* Changed: Update packages

= 2.0.9 - 2023-02-04 =
* Fixed: PHP 8 notices

= 2.0.8 - 2022-10-17 =
* Fixed: PHP notice on the plugins page

= 2.0.7 - 2022-10-11 =
* Fixed: Minor bug fixes

= 2.0.6 - 2022-07-04 =
* Fixed: Minor bug fixes

= 2.0.5 - 2022-06-24 =
* Fixed: Minor bug fixes

= 2.0.4 - 2022-01-09 =
* Added: Order options in widget
* Fixed: Minor bug fixes

= 2.0.3 - 2021-07-20 =
* Changed: WordPress 5.8 compatibility
* Fixed: Minor bug fixes

= 2.0.2 - 2020-07-02 =
* Fixed: Minor bug fixes

= 2.0.1 - 2020-07-01 =
* Fixed: Bug in custom post type

= 2.0.0 - 2020-06-21 =
* Added: Radio mode
* Added: Maximum posts option
* Changed: Major code refactoring
* Fixed: Minor bug fixes

= 1.4.1 - 2019-02-08 =
* Fixed: Links

= 1.4.0 - 2016-08-09 =
* Changed: WordPress 4.6 compatibility
* Fixed: Allow Editor to toggle checkbox
* Fixed: Minor bug fixes

= 1.3 - 2016-08-09 =
* Fixed: Minor bug fixes

= 1.2 - 2015-12-11 =
* Fixed: Minor bug fixes

= 1.1 - 2015-11-09 =
* Added: Metabox in edit screen to enable/disable featured
* Changed: Compatibility check with WordPress 4.2
* Fixed: Minor bug fixes

= 1.0.2 - 2015-11-09 =
* Fixed: Bug fixes

= 1.0.1 - 2015-11-09 =
* Added: Featured Posts Widget
* Fixed: Bug fixes

= 1.0.0 - 2015-11-09 =
* Initial release

== Upgrade Notice ==
NS Featured Posts
