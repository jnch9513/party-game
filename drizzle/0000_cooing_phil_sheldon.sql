CREATE TABLE `rooms` (
	`code` text PRIMARY KEY NOT NULL,
	`rev` integer NOT NULL,
	`data` text NOT NULL,
	`expires` integer NOT NULL
);
