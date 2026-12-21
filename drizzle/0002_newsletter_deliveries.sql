CREATE TABLE `newsletter_deliveries` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`period` text NOT NULL,
	`subscriber_id` integer NOT NULL,
	`ok` integer NOT NULL,
	`sent_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `newsletter_deliveries_period_sub_idx` ON `newsletter_deliveries` (`period`,`subscriber_id`);