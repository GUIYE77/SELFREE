CREATE TABLE `pageviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`path` text NOT NULL,
	`lang` text,
	`market` text,
	`referrer` text,
	`device` text,
	`visitor_hash` text,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `pageviews_created` ON `pageviews` (`created_at`);