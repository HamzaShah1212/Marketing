-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Dec 01, 2026 at 10:49 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `safecitytaskmangement`
--

-- --------------------------------------------------------

--
-- Table structure for table `activity_log`
--

CREATE TABLE `activity_log` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `task_id` int(11) DEFAULT NULL,
  `action` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `activity_log`
--

INSERT INTO `activity_log` (`id`, `user_id`, `task_id`, `action`, `created_at`) VALUES
(31, 69, NULL, 'Deleted task ID: 184', '2026-10-30 09:22:11'),
(32, 69, NULL, 'Deleted task ID: 183', '2026-10-30 09:22:14'),
(38, 71, NULL, 'Deleted task ID: 182', '2026-10-30 09:25:41'),
(39, 71, NULL, 'Deleted task ID: 181', '2026-10-30 09:25:44'),
(40, 69, NULL, 'Deleted task ID: 177', '2026-10-30 09:25:57'),
(41, 69, NULL, 'Deleted task ID: 178', '2026-10-30 09:25:59'),
(42, 69, NULL, 'Deleted task ID: 179', '2026-10-30 09:26:01'),
(43, 69, NULL, 'Deleted task ID: 180', '2026-10-30 09:26:03'),
(46, 69, NULL, 'Deleted task ID: 186', '2026-10-30 09:48:21'),
(63, 71, NULL, 'Deleted task ID: 189', '2026-10-30 11:23:17'),
(64, 71, NULL, 'Deleted task ID: 185', '2026-10-30 11:23:20'),
(65, 71, NULL, 'Deleted task ID: 187', '2026-10-30 11:23:23'),
(68, 70, NULL, 'Deleted task ID: 188', '2026-10-30 12:36:02'),
(69, 70, NULL, 'Deleted task ID: 190', '2026-10-30 12:36:05'),
(71, 70, NULL, 'Deleted task ID: 191', '2026-10-30 12:51:56'),
(73, 70, NULL, 'Deleted task ID: 192', '2026-11-01 14:03:26'),
(99, 70, NULL, 'Deleted task ID: 195', '2026-11-01 19:09:41'),
(100, 70, NULL, 'Deleted task ID: 193', '2026-11-01 19:12:28'),
(101, 70, NULL, 'Deleted task ID: 194', '2026-11-01 19:33:30'),
(102, 70, NULL, 'Deleted task ID: 196', '2026-11-01 19:33:32'),
(105, 70, NULL, 'Deleted task ID: 197', '2026-11-02 05:00:41'),
(106, 70, NULL, 'Deleted task ID: 198', '2026-11-02 05:00:44'),
(109, 69, 200, 'Created new task: 6 Graphics Post Nail studio', '2026-11-02 06:37:57'),
(111, 70, NULL, 'Deleted task ID: 201', '2026-11-02 06:40:32'),
(113, 70, NULL, 'Deleted task ID: 202', '2026-11-02 07:07:45'),
(115, 70, NULL, 'Deleted task ID: 203', '2026-11-02 07:18:27'),
(118, 75, 200, 'Marked task complete and requested approval', '2026-11-02 09:01:54'),
(120, 75, 200, 'Uploaded a file: Private. Personal. Polished Design.jpg', '2026-11-02 10:03:20'),
(121, 75, 200, 'Uploaded a file: Private. Personal. Polished Design.jpg', '2026-11-02 10:08:02'),
(122, 75, 200, 'Uploaded a file: Red, With a Winter Glow.jpg', '2026-11-02 10:08:02'),
(123, 75, 200, 'Uploaded a file: Structure Is the Secret.jpg', '2026-11-02 10:08:02'),
(124, 75, 200, 'Uploaded a file: Whate is apex.jpg', '2026-11-02 10:08:02'),
(125, 75, 200, 'Uploaded a file: Which Service Is Right for You.jpg', '2026-11-02 10:08:02'),
(126, 75, 200, 'Uploaded a file: Winter Nail Trends We’re Booking.jpg', '2026-11-02 10:08:02'),
(127, 75, 200, 'Uploaded a file: Winter Nail Trends We’re Booking.jpg', '2026-11-02 10:34:44'),
(128, 75, 200, 'Uploaded a file: Red, With a Winter Glow.jpg', '2026-11-02 10:35:42'),
(129, 71, 204, 'Created new task: educational reel-acne', '2026-11-02 10:40:07'),
(130, 71, 205, 'Created new task: voive over reel', '2026-11-02 11:10:25'),
(131, 74, 205, 'Changed task status to Paused', '2026-11-02 11:22:25'),
(133, 74, 204, 'Marked task complete and requested approval', '2026-11-02 11:54:02'),
(134, 74, 205, 'Changed task status to In Progress', '2026-11-02 12:12:00'),
(135, 71, 200, 'Approved task completion', '2026-11-02 12:17:25'),
(136, 74, 205, 'Changed task status to Paused', '2026-11-02 12:50:58'),
(142, 70, NULL, 'Deleted task ID: 206', '2026-11-02 13:23:59'),
(143, 70, NULL, 'Deleted task ID: 207', '2026-11-02 13:24:05'),
(145, 70, 209, 'Created new task: Zirconium Crown: Video Ad Script', '2026-11-03 05:05:21'),
(146, 74, 209, 'Changed task status to Paused', '2026-11-03 05:11:09'),
(147, 70, 210, 'Created new task: Teeth Whitening: Static Post', '2026-11-03 05:24:15'),
(148, 70, 210, 'Updated task details', '2026-11-03 05:27:41'),
(152, 74, 205, 'Marked task complete and requested approval', '2026-11-03 06:15:21'),
(154, 74, 209, 'Changed task status to In Progress', '2026-11-03 06:22:28'),
(155, 70, NULL, 'Deleted task ID: 211', '2026-11-03 06:27:40'),
(156, 70, 212, 'Created new task: Dr Umar facelit Educational Video', '2026-11-03 06:58:13'),
(157, 70, 213, 'Created new task: Dr Laraib Videos', '2026-11-03 06:59:42'),
(158, 74, 209, 'Changed task status to Paused', '2026-11-03 07:12:06'),
(159, 74, 212, 'Changed task status to Paused', '2026-11-03 07:12:07'),
(160, 74, 213, 'Changed task status to Paused', '2026-11-03 07:12:12'),
(161, 71, 214, 'Created new task: carbon laser', '2026-11-03 07:14:44'),
(162, 70, 215, 'Created new task: Create a Creative Ad Design for Azure', '2026-11-03 07:41:59'),
(163, 70, 215, 'Updated task details', '2026-11-03 08:04:26'),
(164, 70, 216, 'Created new task: Create Coming Soon Desing for Azure', '2026-11-03 08:28:59'),
(165, 74, 214, 'Marked task complete and requested approval', '2026-11-03 08:31:43'),
(166, 70, 216, 'Updated task details', '2026-11-03 08:31:46'),
(167, 71, 217, 'Created new task: exosomes', '2026-11-03 09:53:14'),
(168, 70, NULL, 'Deleted task ID: 199', '2026-11-03 10:02:58'),
(169, 75, 210, 'Marked task complete and requested approval', '2026-11-03 10:22:29'),
(170, 75, 216, 'Changed task status to Paused', '2026-11-03 10:30:15'),
(171, 69, 218, 'Created new task: 2 Camp', '2026-11-03 11:15:20'),
(172, 69, 219, 'Created new task: Update on all ads on different ads account', '2026-11-03 11:16:31'),
(173, 69, 218, 'Updated task details', '2026-11-03 11:24:49'),
(174, 74, 213, 'Marked task complete and requested approval', '2026-11-03 11:32:25'),
(175, 75, 215, 'Marked task complete and requested approval', '2026-11-03 11:49:33'),
(176, 75, 216, 'Changed task status to In Progress', '2026-11-03 11:50:07'),
(177, 69, 215, 'Updated task details', '2026-11-03 12:14:21'),
(178, 75, 215, 'Marked task complete and requested approval', '2026-11-03 12:28:19'),
(179, 71, 220, 'Created new task: HMA Carousel- make changes in post', '2026-11-03 12:39:48'),
(180, 71, 221, 'Created new task: make changes in carousel', '2026-11-03 12:47:21'),
(181, 71, 220, 'Updated task details', '2026-11-03 12:47:40'),
(182, 69, 222, 'Created new task: azure video ad', '2026-11-03 13:01:25'),
(183, 77, 218, 'Marked task complete and requested approval', '2026-11-03 13:01:32'),
(184, 69, 218, 'Approved task completion', '2026-11-03 13:09:14'),
(185, 71, 223, 'Created new task: reel covers', '2026-11-03 13:10:40'),
(186, 75, 221, 'Changed task status to Paused', '2026-11-03 13:10:42'),
(187, 75, 220, 'Changed task status to Paused', '2026-11-03 13:10:46'),
(189, 75, 216, 'Changed task status to Pending', '2026-11-03 13:12:39'),
(190, 75, 216, 'Marked task complete and requested approval', '2026-11-03 13:12:56'),
(191, 77, 219, 'Changed task status to Paused', '2026-11-03 13:16:16'),
(192, 77, 219, 'Changed task status to In Progress', '2026-11-04 04:24:15'),
(193, 69, 224, 'Created new task: ad', '2026-11-04 04:42:52'),
(194, 74, 217, 'Changed task status to In Progress', '2026-11-04 04:58:00'),
(195, 70, 225, 'Created new task: Create One design for Dental Implant in English and One in Urdu', '2026-11-04 04:59:36'),
(196, 70, 226, 'Created new task: Create one video for Dental Implant and one video for Zirconium Crown.  Total - 2 Videos.', '2026-11-04 05:01:12'),
(197, 75, 225, 'Changed task status to Paused', '2026-11-04 05:22:37'),
(198, 69, 227, 'Created new task: ad audience update', '2026-11-04 05:26:44'),
(199, 69, 228, 'Created new task: upload meet video', '2026-11-04 05:30:04'),
(200, 69, 229, 'Created new task: check all projects proggress', '2026-11-04 05:31:21'),
(202, 69, 216, 'Approved task completion', '2026-11-04 05:32:30'),
(203, 74, 217, 'Marked task complete and requested approval', '2026-11-04 05:41:03'),
(204, 74, 226, 'Changed task status to Paused', '2026-11-04 05:43:24'),
(205, 74, 209, 'Changed task status to In Progress', '2026-11-04 06:01:57'),
(206, 71, 205, 'Approved task completion', '2026-11-04 06:38:04'),
(208, 69, 232, 'Created new task: Highlights insta cover', '2026-11-04 06:40:19'),
(209, 69, 233, 'Created new task: Highlights cover', '2026-11-04 06:40:52'),
(210, 71, 214, 'Approved task completion', '2026-11-04 06:41:12'),
(211, 75, 223, 'Marked task complete and requested approval', '2026-11-04 06:46:46'),
(213, 71, 210, 'Approved task completion', '2026-11-04 06:55:53'),
(215, 70, 229, 'Updated task details', '2026-11-04 07:16:59'),
(216, 71, 213, 'Approved task completion', '2026-11-04 07:26:50'),
(217, 71, 204, 'Approved task completion', '2026-11-04 07:26:58'),
(218, 77, 227, 'Changed task status to Paused', '2026-11-04 07:38:49'),
(220, 70, NULL, 'Deleted task ID: 234', '2026-11-04 08:00:49'),
(222, 70, NULL, 'Deleted task ID: 235', '2026-11-04 08:37:58'),
(226, 71, 228, 'Updated task details', '2026-11-04 08:52:08'),
(229, 77, 224, 'Marked task complete and requested approval', '2026-11-04 09:01:13'),
(230, 70, NULL, 'Deleted task ID: 237', '2026-11-04 09:02:03'),
(231, 70, NULL, 'Deleted task ID: 236', '2026-11-04 09:02:06'),
(232, 71, 240, 'Created new task: azure-posts', '2026-11-04 09:04:49'),
(233, 71, 221, 'Updated task details', '2026-11-04 09:11:06'),
(234, 70, NULL, 'Deleted task ID: 239', '2026-11-04 09:23:36'),
(235, 74, 209, 'Marked task complete and requested approval', '2026-11-04 09:46:23'),
(236, 74, 212, 'Changed task status to In Progress', '2026-11-04 09:51:54'),
(237, 70, 229, 'Updated task details', '2026-11-04 09:52:36'),
(239, 70, NULL, 'Deleted task ID: 241', '2026-11-04 09:53:59'),
(240, 70, NULL, 'Deleted task ID: 238', '2026-11-04 10:28:55'),
(241, 75, 225, 'Changed task status to In Progress', '2026-11-04 10:31:25'),
(242, 71, 242, 'Created new task: trend reel', '2026-11-04 10:53:59'),
(243, 71, 243, 'Created new task: reel-trend', '2026-11-04 10:56:29'),
(244, 74, 243, 'Changed task status to Paused', '2026-11-04 10:56:54'),
(245, 74, 242, 'Changed task status to Paused', '2026-11-04 10:56:55'),
(247, 70, NULL, 'Deleted task ID: 244', '2026-11-04 11:21:30'),
(248, 77, 219, 'Changed task status to Paused', '2026-11-04 11:24:48'),
(249, 77, 227, 'Marked task complete and requested approval', '2026-11-04 11:24:58'),
(250, 70, 215, 'Approved task completion', '2026-11-04 11:56:16'),
(251, 77, 222, 'Changed task status to Paused', '2026-11-04 12:03:24'),
(252, 74, 212, 'Marked task complete and requested approval', '2026-11-04 12:25:30'),
(253, 74, 242, 'Changed task status to In Progress', '2026-11-04 12:29:36'),
(254, 71, 245, 'Created new task: highlight cover', '2026-11-04 12:38:22'),
(255, 75, 225, 'Marked task complete and requested approval', '2026-11-04 12:41:51'),
(256, 70, 225, 'Approved task completion', '2026-11-04 12:42:48'),
(257, 71, 228, 'Approved task completion', '2026-11-04 12:42:51'),
(258, 70, NULL, 'Deleted task ID: 208', '2026-11-04 12:43:04'),
(259, 75, 245, 'Marked task complete and requested approval', '2026-11-04 12:48:36'),
(260, 74, 242, 'Marked task complete and requested approval', '2026-11-04 12:57:31'),
(261, 71, 246, 'Created new task: nails- changes', '2026-11-04 12:57:43'),
(262, 74, 243, 'Changed task status to In Progress', '2026-11-04 12:57:56'),
(263, 74, 243, 'Marked task complete and requested approval', '2026-11-04 13:12:07'),
(264, 71, 242, 'Approved task completion', '2026-11-04 13:13:37'),
(265, 71, 243, 'Approved task completion', '2026-11-04 13:14:53'),
(266, 71, 217, 'Approved task completion', '2026-11-04 13:15:03'),
(267, 75, 246, 'Changed task status to Paused', '2026-11-05 09:17:44'),
(268, 75, 221, 'Changed task status to In Progress', '2026-11-05 09:17:51'),
(269, 70, 247, 'Created new task: Coming Soon For Skin Radiance', '2026-11-05 09:44:36'),
(270, 74, 247, 'Changed task status to Paused', '2026-11-05 09:45:54'),
(272, 77, 219, 'Added a comment', '2026-11-05 10:31:44'),
(273, 74, 226, 'Changed task status to In Progress', '2026-11-05 10:47:08'),
(274, 75, 221, 'Marked task complete and requested approval', '2026-11-05 11:37:37'),
(275, 75, 246, 'Changed task status to In Progress', '2026-11-05 11:47:16'),
(276, 70, 249, 'Created new task: Create a Maketing Plan for Skin Radiance , Clestial , and Azure', '2026-11-05 12:26:38'),
(277, 74, 226, 'Marked task complete and requested approval', '2026-11-05 12:50:58'),
(278, 74, 247, 'Changed task status to In Progress', '2026-11-05 12:53:12'),
(279, 75, 246, 'Marked task complete and requested approval', '2026-11-05 12:57:51'),
(280, 74, 247, 'Marked task complete and requested approval', '2026-11-05 13:09:51'),
(281, 70, 209, 'Approved task completion', '2026-11-05 13:13:04'),
(282, 70, 250, 'Created new task: HM Aesthetics', '2026-11-05 13:32:02'),
(283, 70, 250, 'Updated task details', '2026-11-05 13:33:02'),
(289, 77, 219, 'Changed task status to In Progress', '2026-11-06 05:29:12'),
(290, 77, 222, 'Changed task status to In Progress', '2026-11-06 05:29:24'),
(291, 70, 252, 'Created new task: Team Trending Reels', '2026-11-06 05:54:16'),
(292, 75, 240, 'Marked task complete and requested approval', '2026-11-06 07:00:28'),
(293, 69, 253, 'Created new task: ad', '2026-11-06 07:33:01'),
(294, 69, 254, 'Created new task: i8 clinic exsome female ad', '2026-11-06 07:46:10'),
(295, 75, 250, 'Marked task complete and requested approval', '2026-11-06 09:23:25'),
(296, 71, 255, 'Created new task: reel cover', '2026-11-06 09:32:25'),
(297, 77, 254, 'Marked task complete and requested approval', '2026-11-06 09:38:30'),
(298, 69, 256, 'Created new task: 3 ads camp', '2026-11-06 09:49:33'),
(299, 77, 256, 'Uploaded a file: 1793958573_6aeda2ad277b1_WhatsApp Image 2026-10-26 at 5.23.55 PM (2).jpeg', '2026-11-06 09:53:27'),
(300, 77, 256, 'Added a comment', '2026-11-06 09:53:43'),
(301, 70, 257, 'Created new task: Create 3 ads Design', '2026-11-06 09:56:24'),
(302, 75, 255, 'Marked task complete and requested approval', '2026-11-06 09:59:03'),
(303, 75, 257, 'Marked task complete and requested approval', '2026-11-06 10:03:33'),
(304, 70, 250, 'Approved task completion', '2026-11-06 10:15:43'),
(305, 70, 256, 'Uploaded a file: PriceChange.jpg', '2026-11-06 10:17:12'),
(306, 71, 223, 'Approved task completion', '2026-11-06 10:32:41'),
(307, 71, 247, 'Approved task completion', '2026-11-06 10:32:47'),
(308, 70, 245, 'Approved task completion', '2026-11-06 10:33:01'),
(309, 71, 245, 'Approved task completion', '2026-11-06 10:33:03'),
(310, 71, 233, 'Updated task details', '2026-11-06 10:33:32'),
(311, 70, 233, 'Approved task completion', '2026-11-06 10:34:09'),
(312, 71, 212, 'Approved task completion', '2026-11-06 10:46:12'),
(313, 74, 252, 'Marked task complete and requested approval', '2026-11-06 10:51:20'),
(314, 70, 258, 'Created new task: HM Aesthetics', '2026-11-06 11:18:24'),
(315, 70, 258, 'Updated task details', '2026-11-06 11:19:17'),
(316, 70, 258, 'Updated task details', '2026-11-06 11:20:11'),
(317, 69, 259, 'Created new task: nabile laser ad nd graphic', '2026-11-06 11:22:19'),
(318, 70, 260, 'Created new task: HM aesthetics  Create Videos', '2026-11-06 11:22:59'),
(319, 74, 260, 'Changed task status to Pending', '2026-11-06 11:24:31'),
(320, 74, 260, 'Changed task status to In Progress', '2026-11-06 11:24:38'),
(321, 74, 260, 'Changed task status to Paused', '2026-11-06 11:24:48'),
(322, 70, 261, 'Created new task: Dr Nabila', '2026-11-06 11:25:09'),
(323, 75, 220, 'Changed task status to In Progress', '2026-11-06 11:46:15'),
(324, 75, 220, 'Marked task complete and requested approval', '2026-11-06 11:46:49'),
(326, 70, 262, 'Created new task: Laser Hair Removal Design', '2026-11-06 11:53:18'),
(327, 69, 254, 'Approved task completion', '2026-11-06 12:10:59'),
(328, 71, 263, 'Created new task: Trend-reel', '2026-11-06 12:23:12'),
(329, 71, 264, 'Created new task: 2 reels-trends', '2026-11-06 12:25:05'),
(330, 74, 258, 'Changed task status to Paused', '2026-11-06 12:26:20'),
(331, 74, 264, 'Marked task complete and requested approval', '2026-11-06 12:44:21'),
(332, 71, 265, 'Created new task: procedure reels', '2026-11-06 12:52:55'),
(333, 74, 265, 'Changed task status to Paused', '2026-11-06 12:53:54'),
(334, 71, 266, 'Created new task: reel cover', '2026-11-06 13:03:00'),
(335, 74, 263, 'Marked task complete and requested approval', '2026-11-06 13:10:42'),
(336, 77, 222, 'Marked task complete and requested approval', '2026-11-06 13:21:35'),
(337, 77, 253, 'Marked task complete and requested approval', '2026-11-06 13:22:02'),
(338, 74, 258, 'Changed task status to In Progress', '2026-11-09 04:52:30'),
(341, 70, NULL, 'Deleted task ID: 251', '2026-11-09 04:55:09'),
(343, 70, NULL, 'Deleted task ID: 267', '2026-11-09 05:26:18'),
(346, 70, 270, 'Created new task: SUNRISE - CONTENT PLAN', '2026-11-09 05:41:46'),
(347, 71, 271, 'Created new task: reel covers', '2026-11-09 06:26:10'),
(348, 75, 261, 'Marked task complete and requested approval', '2026-11-09 06:40:26'),
(349, 75, 262, 'Marked task complete and requested approval', '2026-11-09 06:41:00'),
(351, 71, 272, 'Created new task: reel covers', '2026-11-09 06:52:53'),
(353, 71, 266, 'Updated task details', '2026-11-09 06:57:23'),
(354, 71, 273, 'Created new task: highlights cover', '2026-11-09 07:00:09'),
(355, 76, 270, 'Marked task complete and requested approval', '2026-11-09 07:01:56'),
(356, 71, 273, 'Updated task details', '2026-11-09 07:03:07'),
(357, 75, 266, 'Marked task complete and requested approval', '2026-11-09 07:20:03'),
(358, 75, 272, 'Marked task complete and requested approval', '2026-11-09 07:21:28'),
(359, 74, 258, 'Marked task complete and requested approval', '2026-11-09 07:22:39'),
(360, 71, 273, 'Updated task details', '2026-11-09 07:24:42'),
(361, 74, 265, 'Changed task status to In Progress', '2026-11-09 07:25:09'),
(363, 77, 249, 'Uploaded a file: DSC01353.jpeg', '2026-11-09 07:28:07'),
(364, 77, 249, 'Uploaded a file: DSC01415.jpeg', '2026-11-09 07:28:07'),
(365, 75, 273, 'Marked task complete and requested approval', '2026-11-09 07:35:34'),
(368, 70, 276, 'Created new task: Make a Video on Dr Essa laboratory', '2026-11-09 07:48:41'),
(369, 74, 276, 'Changed task status to Paused', '2026-11-09 07:49:08'),
(370, 70, NULL, 'Deleted task ID: 274', '2026-11-09 07:50:58'),
(371, 71, 276, 'Updated task details', '2026-11-09 07:54:52'),
(372, 70, NULL, 'Deleted task ID: 275', '2026-11-09 07:56:40'),
(373, 70, 277, 'Created new task: Dr Essa Video', '2026-11-09 07:58:31'),
(374, 74, 277, 'Changed task status to Paused', '2026-11-09 08:06:40'),
(375, 74, 265, 'Marked task complete and requested approval', '2026-11-09 08:06:47'),
(376, 71, 278, 'Created new task: post design', '2026-11-09 08:12:57'),
(377, 71, 279, 'Created new task: reel covers', '2026-11-09 08:30:23'),
(378, 71, 280, 'Created new task: highlight covers', '2026-11-09 08:31:27'),
(379, 76, 271, 'Marked task complete and requested approval', '2026-11-09 08:32:12'),
(380, 69, 281, 'Created new task: new reels data', '2026-11-09 08:42:28'),
(381, 71, 265, 'Approved task completion', '2026-11-09 08:43:55'),
(382, 71, 263, 'Approved task completion', '2026-11-09 08:44:26'),
(383, 74, 260, 'Changed task status to In Progress', '2026-11-09 08:45:30'),
(384, 69, 282, 'Created new task: 3 ads campaig', '2026-11-09 08:50:04'),
(385, 69, 283, 'Created new task: new ads idea', '2026-11-09 08:50:52'),
(386, 71, 220, 'Updated task details', '2026-11-09 08:51:23'),
(387, 71, 220, 'Updated task details', '2026-11-09 08:51:44'),
(388, 69, 284, 'Created new task: nabila 3 ads', '2026-11-09 08:52:10'),
(389, 71, 271, 'Approved task completion', '2026-11-09 08:59:46'),
(390, 71, 285, 'Created new task: reel covers', '2026-11-09 09:00:55'),
(391, 71, 286, 'Created new task: highlight covers', '2026-11-09 09:09:53'),
(392, 71, 287, 'Created new task: reel cover- changes', '2026-11-09 09:19:23'),
(393, 76, 278, 'Marked task complete and requested approval', '2026-11-09 09:29:29'),
(394, 71, 287, 'Updated task details', '2026-11-09 09:29:35'),
(396, 76, 280, 'Marked task complete and requested approval', '2026-11-09 09:55:43'),
(402, 71, 292, 'Created new task: AI REELS for dental', '2026-11-09 10:06:40'),
(403, 74, 292, 'Changed task status to Paused', '2026-11-09 10:06:58'),
(404, 69, 293, 'Created new task: glow deal ad', '2026-11-09 10:07:39'),
(405, 76, 286, 'Marked task complete and requested approval', '2026-11-09 10:09:01'),
(406, 77, 294, 'Created new task: IV Drip', '2026-11-09 10:11:09'),
(407, 77, 282, 'Marked task complete and requested approval', '2026-11-09 10:21:01'),
(408, 74, 260, 'Marked task complete and requested approval', '2026-11-09 10:21:11'),
(409, 74, 277, 'Changed task status to In Progress', '2026-11-09 10:21:26'),
(410, 71, 286, 'Approved task completion', '2026-11-09 10:27:28'),
(411, 71, 278, 'Approved task completion', '2026-11-09 10:28:24'),
(412, 77, 259, 'Changed task status to Paused', '2026-11-09 10:29:16'),
(413, 76, 279, 'Marked task complete and requested approval', '2026-11-09 10:37:07'),
(414, 76, 287, 'Marked task complete and requested approval', '2026-11-09 10:40:22'),
(415, 71, 287, 'Approved task completion', '2026-11-09 10:41:35'),
(420, 70, NULL, 'Deleted task ID: 295', '2026-11-09 10:55:16'),
(421, 74, 277, 'Marked task complete and requested approval', '2026-11-09 10:57:41'),
(422, 71, 280, 'Approved task completion', '2026-11-09 11:05:52'),
(423, 71, 279, 'Approved task completion', '2026-11-09 11:08:31'),
(424, 71, 296, 'Created new task: reel cover', '2026-11-09 11:15:17'),
(425, 74, 276, 'Changed task status to In Progress', '2026-11-09 11:31:43'),
(426, 70, NULL, 'Deleted task ID: 291', '2026-11-09 11:38:33'),
(427, 70, NULL, 'Deleted task ID: 289', '2026-11-09 11:38:38'),
(428, 70, NULL, 'Deleted task ID: 288', '2026-11-09 11:38:40'),
(429, 69, 297, 'Created new task: 4,5 creative', '2026-11-09 11:40:08'),
(430, 71, 298, 'Created new task: reel covers', '2026-11-09 11:41:46'),
(431, 71, 270, 'Approved task completion', '2026-11-09 11:47:31'),
(432, 71, 272, 'Approved task completion', '2026-11-09 12:07:05'),
(433, 71, 232, 'Updated task details', '2026-11-09 12:17:44'),
(434, 71, 277, 'Approved task completion', '2026-11-09 12:22:57'),
(435, 71, 273, 'Approved task completion', '2026-11-09 12:23:10'),
(437, 75, 294, 'Marked task complete and requested approval', '2026-11-09 12:39:44'),
(438, 70, 294, 'Approved task completion', '2026-11-09 12:39:51'),
(439, 77, 284, 'Marked task complete and requested approval', '2026-11-10 04:34:51'),
(440, 77, 293, 'Marked task complete and requested approval', '2026-11-10 04:34:54'),
(441, 77, 259, 'Marked task complete and requested approval', '2026-11-10 04:35:00'),
(442, 77, 256, 'Marked task complete and requested approval', '2026-11-10 04:35:06'),
(443, 76, 298, 'Changed task status to Paused', '2026-11-10 04:42:24'),
(444, 76, 285, 'Changed task status to Paused', '2026-11-10 04:42:27'),
(445, 76, 296, 'Changed task status to Paused', '2026-11-10 04:42:31'),
(446, 77, 300, 'Created new task: Carbon Laser treatment - Video', '2026-11-10 04:50:09'),
(447, 74, 300, 'Changed task status to Paused', '2026-11-10 05:02:48'),
(448, 70, 300, 'Updated task details', '2026-11-10 05:03:37'),
(450, 77, 301, 'Created new task: IV Drip Therapy for Glowing Skin', '2026-11-10 05:39:14'),
(451, 76, 297, 'Marked task complete and requested approval', '2026-11-10 06:05:16'),
(452, 76, 298, 'Changed task status to In Progress', '2026-11-10 06:14:27'),
(453, 69, 302, 'Created new task: GMB post', '2026-11-10 06:15:28'),
(454, 69, 303, 'Created new task: Tiktok posts', '2026-11-10 06:16:28'),
(455, 76, 220, 'Changed task status to Paused', '2026-11-10 06:18:55'),
(456, 76, 298, 'Changed task status to Paused', '2026-11-10 06:19:02'),
(457, 76, 285, 'Changed task status to In Progress', '2026-11-10 06:25:47'),
(460, 76, 296, 'Marked task complete and requested approval', '2026-11-10 07:06:45'),
(461, 76, 285, 'Marked task complete and requested approval', '2026-11-10 07:11:59'),
(462, 70, 296, 'Updated task details', '2026-11-10 07:12:17'),
(463, 69, 304, 'Created new task: content calender', '2026-11-10 07:12:25'),
(464, 76, 296, 'Marked task complete and requested approval', '2026-11-10 07:35:56'),
(465, 76, 220, 'Changed task status to In Progress', '2026-11-10 07:36:07'),
(466, 75, 301, 'Marked task complete and requested approval', '2026-11-10 07:56:01'),
(467, 76, 220, 'Marked task complete and requested approval', '2026-11-10 08:35:54'),
(468, 71, 303, 'Updated task details', '2026-11-10 08:53:14'),
(469, 71, 305, 'Created new task: post', '2026-11-10 09:11:50'),
(470, 71, 306, 'Created new task: carousel', '2026-11-10 09:12:53'),
(471, 74, 276, 'Marked task complete and requested approval', '2026-11-10 09:15:11'),
(472, 71, 307, 'Created new task: AI generated video', '2026-11-10 09:18:13'),
(473, 74, 307, 'Changed task status to Paused', '2026-11-10 09:18:56'),
(474, 71, 308, 'Created new task: post design', '2026-11-10 09:19:07'),
(475, 71, 309, 'Created new task: post design', '2026-11-10 09:20:03'),
(476, 71, 310, 'Created new task: post design', '2026-11-10 09:21:04'),
(477, 70, 311, 'Created new task: Create a Video on Skin Radiance', '2026-11-10 09:21:42'),
(478, 71, 312, 'Created new task: post design', '2026-11-10 09:21:47'),
(479, 71, 313, 'Created new task: ai generated reel', '2026-11-10 09:22:37'),
(480, 74, 313, 'Changed task status to Paused', '2026-11-10 09:23:08'),
(481, 74, 311, 'Changed task status to Paused', '2026-11-10 09:23:10'),
(482, 74, 300, 'Changed task status to In Progress', '2026-11-10 09:27:32'),
(483, 76, 312, 'Changed task status to Paused', '2026-11-10 09:28:20'),
(484, 76, 309, 'Changed task status to Paused', '2026-11-10 09:29:08'),
(485, 76, 308, 'Changed task status to Paused', '2026-11-10 09:30:43'),
(486, 76, 306, 'Changed task status to Paused', '2026-11-10 09:30:48'),
(487, 76, 305, 'Changed task status to Paused', '2026-11-10 09:30:53'),
(488, 77, 314, 'Created new task: IV Glow Drip Video - Celestial', '2026-11-10 09:33:49'),
(489, 74, 314, 'Changed task status to Paused', '2026-11-10 09:34:54'),
(490, 76, 310, 'Marked task complete and requested approval', '2026-11-10 09:47:58'),
(491, 74, 292, 'Changed task status to Pending', '2026-11-10 09:48:59'),
(492, 74, 292, 'Changed task status to Paused', '2026-11-10 09:49:06'),
(494, 76, 309, 'Changed task status to In Progress', '2026-11-10 10:04:16'),
(495, 70, 315, 'Created new task: Make any design just make it for hiring female aesthetician and receptionist', '2026-11-10 10:16:04'),
(496, 70, 315, 'Updated task details', '2026-11-10 10:37:30'),
(497, 74, 300, 'Marked task complete and requested approval', '2026-11-10 10:38:45'),
(498, 70, 315, 'Updated task details', '2026-11-10 10:44:40'),
(499, 70, 315, 'Updated task details', '2026-11-10 10:45:58'),
(500, 76, 309, 'Marked task complete and requested approval', '2026-11-10 10:47:05'),
(501, 70, 315, 'Updated task details', '2026-11-10 10:55:30'),
(502, 76, 312, 'Marked task complete and requested approval', '2026-11-10 11:05:25'),
(503, 74, 313, 'Changed task status to In Progress', '2026-11-10 11:36:25'),
(505, 77, 283, 'Marked task complete and requested approval', '2026-11-10 12:12:29'),
(506, 75, 315, 'Marked task complete and requested approval', '2026-11-10 12:17:47'),
(507, 71, 316, 'Created new task: REEL COVERS', '2026-11-10 12:26:45'),
(508, 71, 317, 'Created new task: HIGHLIGHT COVERS', '2026-11-10 12:27:31'),
(509, 71, 221, 'Approved task completion', '2026-11-10 12:28:27'),
(510, 71, 318, 'Created new task: REELS', '2026-11-10 12:30:28'),
(511, 74, 318, 'Changed task status to Paused', '2026-11-10 12:31:00'),
(512, 70, 319, 'Created new task: Welcome post on azure Dr Mahnoor Khan  MBBS RMP CHPE DHPE MHPE, Advanced Certificate in Aesthetics Canadian Centre Karachi.', '2026-11-10 12:43:47'),
(513, 70, NULL, 'Deleted task ID: 230', '2026-11-10 12:48:46'),
(514, 76, 316, 'Changed task status to Paused', '2026-11-11 04:46:04'),
(515, 76, 317, 'Changed task status to Paused', '2026-11-11 04:46:05'),
(516, 76, 305, 'Changed task status to In Progress', '2026-11-11 04:46:22'),
(517, 76, 305, 'Marked task complete and requested approval', '2026-11-11 05:16:05'),
(518, 75, 319, 'Marked task complete and requested approval', '2026-11-11 05:38:53'),
(521, 74, 313, 'Marked task complete and requested approval', '2026-11-11 05:47:24'),
(522, 74, 318, 'Marked task complete and requested approval', '2026-11-11 05:55:23'),
(523, 74, 314, 'Changed task status to In Progress', '2026-11-11 05:56:52'),
(524, 76, 298, 'Marked task complete and requested approval', '2026-11-11 06:11:06'),
(525, 76, 306, 'Marked task complete and requested approval', '2026-11-11 06:14:29'),
(526, 70, 320, 'Created new task: Create a Regal Dental Clinic Videos', '2026-11-11 06:16:39'),
(527, 74, 320, 'Changed task status to Paused', '2026-11-11 06:17:34'),
(528, 70, 320, 'Updated task details', '2026-11-11 07:14:36'),
(529, 70, 320, 'Updated task details', '2026-11-11 07:15:30'),
(530, 71, 319, 'Approved task completion', '2026-11-11 07:25:19'),
(531, 71, 240, 'Approved task completion', '2026-11-11 07:43:14'),
(532, 70, 320, 'Updated task details', '2026-11-11 07:52:49'),
(533, 74, 314, 'Marked task complete and requested approval', '2026-11-11 08:06:51'),
(534, 76, 308, 'Marked task complete and requested approval', '2026-11-11 08:15:00'),
(535, 74, 307, 'Changed task status to In Progress', '2026-11-11 09:08:58'),
(536, 74, 292, 'Changed task status to In Progress', '2026-11-11 09:09:04'),
(537, 76, 317, 'Changed task status to In Progress', '2026-11-11 09:10:16'),
(538, 76, 317, 'Marked task complete and requested approval', '2026-11-11 09:14:18'),
(539, 76, 316, 'Marked task complete and requested approval', '2026-11-11 09:52:34'),
(540, 70, 317, 'Updated task details', '2026-11-11 09:53:36'),
(541, 71, 321, 'Created new task: DESIGN CHANGE', '2026-11-11 10:09:56'),
(542, 76, 317, 'Marked task complete and requested approval', '2026-11-11 10:11:04'),
(543, 70, 322, 'Created new task: Create a Highlists Covers For Hm', '2026-11-11 10:14:02'),
(544, 76, 322, 'Marked task complete and requested approval', '2026-11-11 10:18:43'),
(545, 75, 321, 'Marked task complete and requested approval', '2026-11-11 10:56:38'),
(546, 71, 313, 'Approved task completion', '2026-11-11 10:58:15'),
(547, 71, 310, 'Approved task completion', '2026-11-11 10:58:38'),
(548, 71, 300, 'Approved task completion', '2026-11-11 11:01:14'),
(549, 71, 285, 'Approved task completion', '2026-11-11 11:01:54'),
(550, 71, 322, 'Approved task completion', '2026-11-11 11:12:53'),
(551, 71, 309, 'Approved task completion', '2026-11-11 11:13:36'),
(552, 71, 296, 'Approved task completion', '2026-11-11 11:14:25'),
(553, 74, 307, 'Marked task complete and requested approval', '2026-11-11 11:16:53'),
(554, 74, 292, 'Changed task status to Paused', '2026-11-11 11:18:15'),
(555, 74, 320, 'Changed task status to In Progress', '2026-11-11 11:22:32'),
(556, 71, 323, 'Created new task: AI VIDEOS', '2026-11-11 11:30:36'),
(557, 71, 298, 'Approved task completion', '2026-11-11 11:40:36'),
(558, 71, 306, 'Approved task completion', '2026-11-11 11:42:32'),
(559, 71, 308, 'Approved task completion', '2026-11-11 11:42:54'),
(560, 74, 323, 'Changed task status to Paused', '2026-11-11 11:44:31'),
(561, 74, 320, 'Marked task complete and requested approval', '2026-11-11 11:44:48'),
(562, 74, 311, 'Changed task status to Pending', '2026-11-11 11:50:10'),
(563, 74, 292, 'Changed task status to In Progress', '2026-11-11 11:55:19'),
(564, 71, 264, 'Approved task completion', '2026-11-11 11:59:45'),
(565, 71, 317, 'Approved task completion', '2026-11-11 12:00:42'),
(566, 71, 316, 'Approved task completion', '2026-11-11 12:01:13'),
(567, 71, 312, 'Approved task completion', '2026-11-11 12:01:35'),
(568, 71, 305, 'Approved task completion', '2026-11-11 12:02:05'),
(569, 74, 311, 'Changed task status to Paused', '2026-11-11 12:24:17'),
(570, 70, 311, 'Updated task details', '2026-11-11 12:24:50'),
(571, 71, 324, 'Created new task: post', '2026-11-11 12:25:06'),
(572, 71, 318, 'Approved task completion', '2026-11-11 12:25:51'),
(574, 70, NULL, 'Deleted task ID: 290', '2026-11-11 12:28:22'),
(575, 70, NULL, 'Deleted task ID: 299', '2026-11-11 12:29:31'),
(577, 71, 325, 'Created new task: 2 post', '2026-11-11 12:34:00'),
(578, 71, 326, 'Created new task: 3 post design', '2026-11-11 13:01:31'),
(580, 70, 328, 'Created new task: Skin Radiance Clinic Sialkot, Meta Ray-Ban Style Reel', '2026-11-12 09:33:57'),
(582, 74, 328, 'Marked task complete and requested approval', '2026-11-12 10:34:53'),
(584, 74, 311, 'Marked task complete and requested approval', '2026-11-12 11:20:17'),
(585, 74, 292, 'Changed task status to Paused', '2026-11-12 11:22:17'),
(587, 70, 329, 'Created new task: Create a Video on Skin Radiance', '2026-11-12 11:44:12'),
(588, 74, 329, 'Changed task status to Paused', '2026-11-12 11:45:09'),
(589, 70, 330, 'Created new task: Create a regal Dental Clinic Video', '2026-11-12 11:48:17'),
(593, 70, 334, 'Created new task: Create a VIdeo on Azure', '2026-11-12 12:12:24'),
(594, 74, 334, 'Changed task status to Paused', '2026-11-12 12:13:31'),
(595, 70, 335, 'Created new task: Create a VIdeo on Azure', '2026-11-12 12:14:16'),
(596, 70, NULL, 'Deleted task ID: 333', '2026-11-12 12:15:17'),
(598, 74, 335, 'Changed task status to Paused', '2026-11-12 12:16:38'),
(600, 70, 337, 'Created new task: Create a Clestial Rediance Video', '2026-11-12 12:37:43'),
(601, 74, 337, 'Changed task status to Paused', '2026-11-12 12:38:46'),
(602, 70, 301, 'Approved task completion', '2026-11-12 12:40:40'),
(603, 70, 320, 'Approved task completion', '2026-11-12 13:16:04'),
(604, 69, 328, 'Approved task completion', '2026-11-12 13:18:24'),
(605, 75, 325, 'Marked task complete and requested approval', '2026-11-13 05:36:25'),
(606, 70, 338, 'Created new task: Create 3 post of Sunrise 13 November', '2026-11-13 05:37:46'),
(607, 75, 324, 'Marked task complete and requested approval', '2026-11-13 05:38:41'),
(610, 76, 326, 'Changed task status to Paused', '2026-11-13 06:01:24'),
(611, 76, 338, 'Marked task complete and requested approval', '2026-11-13 06:11:06'),
(612, 77, 339, 'Created new task: Lip Filler Design', '2026-11-13 06:17:39'),
(613, 71, 340, 'Created new task: 2 post designs', '2026-11-13 06:29:52'),
(614, 71, 341, 'Created new task: 3 post designs', '2026-11-13 06:31:33'),
(615, 76, 339, 'Marked task complete and requested approval', '2026-11-13 06:39:42'),
(617, 71, 321, 'Approved task completion', '2026-11-13 07:00:39'),
(618, 71, 324, 'Approved task completion', '2026-11-13 07:01:44'),
(619, 77, 343, 'Created new task: Jawline Thread Lift - Azure', '2026-11-13 07:12:57'),
(620, 74, 330, 'Marked task complete and requested approval', '2026-11-13 07:13:07'),
(621, 74, 329, 'Changed task status to In Progress', '2026-11-13 07:16:00'),
(622, 76, 343, 'Changed task status to Paused', '2026-11-13 07:16:47'),
(623, 70, 339, 'Approved task completion', '2026-11-13 07:22:58'),
(625, 76, 343, 'Marked task complete and requested approval', '2026-11-13 07:35:21'),
(626, 71, 345, 'Created new task: reel cover', '2026-11-13 07:35:27'),
(627, 70, 346, 'Created new task: Creata a regal Dental clinic video 13 nov', '2026-11-13 07:36:20'),
(628, 74, 346, 'Changed task status to Paused', '2026-11-13 07:37:58'),
(632, 71, 330, 'Approved task completion', '2026-11-13 07:43:27'),
(635, 75, 345, 'Marked task complete and requested approval', '2026-11-13 08:10:50'),
(636, 70, 349, 'Created new task: Hydrafacial Before and afer', '2026-11-13 08:11:22'),
(637, 70, 350, 'Created new task: Create a Design For sunrise', '2026-11-13 08:16:56'),
(638, 70, 351, 'Created new task: Make an post of 20% off on all dental procedures till 30 November', '2026-11-13 08:22:36'),
(639, 74, 329, 'Marked task complete and requested approval', '2026-11-13 08:29:51'),
(640, 70, 352, 'Created new task: Create post for Dr Ruqkya same to same with dr mahnoor', '2026-11-13 08:32:14'),
(641, 70, NULL, 'Deleted task ID: 348', '2026-11-13 08:34:10'),
(642, 76, 340, 'Marked task complete and requested approval', '2026-11-13 08:56:02'),
(643, 71, 353, 'Created new task: trend post', '2026-11-13 09:02:15'),
(644, 74, 335, 'Changed task status to In Progress', '2026-11-13 09:04:21'),
(645, 76, 353, 'Marked task complete and requested approval', '2026-11-13 09:09:34'),
(646, 76, 349, 'Marked task complete and requested approval', '2026-11-13 09:20:27'),
(647, 75, 352, 'Marked task complete and requested approval', '2026-11-13 09:46:42'),
(648, 76, 326, 'Marked task complete and requested approval', '2026-11-13 09:47:51'),
(649, 76, 350, 'Changed task status to Paused', '2026-11-13 09:49:24'),
(650, 76, 341, 'Changed task status to Paused', '2026-11-13 09:50:12'),
(651, 70, NULL, 'Deleted task ID: 336', '2026-11-13 09:53:46'),
(652, 77, 354, 'Created new task: Crow Feet - Botox', '2026-11-13 09:57:03'),
(653, 76, 354, 'Marked task complete and requested approval', '2026-11-13 10:02:51'),
(654, 74, 335, 'Marked task complete and requested approval', '2026-11-13 10:32:17'),
(655, 75, 351, 'Marked task complete and requested approval', '2026-11-13 10:33:53'),
(656, 71, 355, 'Created new task: EDIT TREND REEL', '2026-11-13 10:37:27'),
(657, 74, 355, 'Marked task complete and requested approval', '2026-11-13 11:22:04'),
(658, 70, 315, 'Approved task completion', '2026-11-13 12:33:34'),
(659, 71, 355, 'Approved task completion', '2026-11-13 12:58:09'),
(660, 71, 353, 'Approved task completion', '2026-11-13 12:58:26'),
(661, 71, 352, 'Approved task completion', '2026-11-13 12:59:22'),
(662, 71, 345, 'Approved task completion', '2026-11-13 13:00:22'),
(663, 71, 340, 'Approved task completion', '2026-11-13 13:00:49'),
(664, 71, 276, 'Approved task completion', '2026-11-13 13:01:41'),
(665, 71, 326, 'Approved task completion', '2026-11-13 13:02:12'),
(666, 71, 356, 'Created new task: 2 post design left', '2026-11-13 13:03:09'),
(675, 81, NULL, 'Deleted task ID: 359', '2026-11-14 13:31:23'),
(676, 81, NULL, 'Deleted task ID: 358', '2026-11-14 13:31:25'),
(677, 81, NULL, 'Deleted task ID: 357', '2026-11-14 13:31:26'),
(678, 81, 360, 'Created new task: Creaet Youtube Video', '2026-11-14 13:32:39'),
(679, 81, 361, 'Created new task: Create a webiste', '2026-11-14 13:34:14'),
(680, 81, 362, 'Created new task: Creaett a android app', '2026-11-14 13:37:00'),
(681, 84, 362, 'Marked task complete and requested approval', '2026-11-14 13:39:34'),
(682, 81, 363, 'Created new task: ticket create website', '2026-11-14 13:40:20'),
(683, 81, 362, 'Updated task details', '2026-11-14 13:40:42'),
(684, 84, 363, 'Marked task complete and requested approval', '2026-11-14 13:40:51'),
(685, 81, 363, 'Approved task completion', '2026-11-14 13:40:58'),
(686, 70, 354, 'Approved task completion', '2026-11-16 05:04:53'),
(687, 70, 343, 'Approved task completion', '2026-11-16 05:04:58'),
(688, 70, 364, 'Created new task: Create a Desgin For Sunrise 16 nov', '2026-11-16 05:06:44'),
(689, 70, 364, 'Updated task details', '2026-11-16 05:07:44'),
(691, 70, NULL, 'Deleted task ID: 365', '2026-11-16 05:11:57'),
(693, 70, 367, 'Created new task: Create a Post Design of Dr Nabila', '2026-11-16 05:48:25'),
(694, 76, 356, 'Marked task complete and requested approval', '2026-11-16 06:19:15'),
(695, 76, 364, 'Changed task status to Paused', '2026-11-16 06:19:27'),
(696, 74, 334, 'Changed task status to In Progress', '2026-11-16 06:24:27'),
(697, 70, 368, 'Created new task: Design for  dr sufyan', '2026-11-16 06:47:23'),
(698, 70, 369, 'Created new task: 16 Nov Zirconium Crown Designs', '2026-11-16 06:56:24'),
(699, 70, 370, 'Created new task: 16 Nov Crown Prep and Crown befor', '2026-11-16 07:00:08'),
(700, 71, 356, 'Approved task completion', '2026-11-16 07:21:50'),
(701, 71, 338, 'Approved task completion', '2026-11-16 07:26:42'),
(702, 71, 329, 'Approved task completion', '2026-11-16 07:28:00'),
(703, 71, 371, 'Created new task: reel cover', '2026-11-16 07:29:29'),
(704, 71, 349, 'Approved task completion', '2026-11-16 07:37:59'),
(705, 71, 335, 'Approved task completion', '2026-11-16 07:47:02'),
(706, 76, 367, 'Marked task complete and requested approval', '2026-11-16 07:47:42'),
(707, 70, 372, 'Created new task: Creata Post of Dr Nabila', '2026-11-16 07:51:49'),
(708, 70, 373, 'Created new task: Creata Post of Dr Nabila 16 Nov', '2026-11-16 07:52:35'),
(709, 70, 374, 'Created new task: Creata Post of Dr Nabila 16 Nov ...', '2026-11-16 07:53:13'),
(710, 70, 375, 'Created new task: Creata Post of Dr Nabila ..... 16 Nov.', '2026-11-16 07:53:59'),
(711, 74, 370, 'Changed task status to Paused', '2026-11-16 07:54:23'),
(712, 74, 334, 'Marked task complete and requested approval', '2026-11-16 07:54:28'),
(713, 76, 368, 'Changed task status to Pending', '2026-11-16 07:54:36'),
(714, 76, 372, 'Changed task status to Pending', '2026-11-16 07:54:38'),
(715, 76, 373, 'Changed task status to Paused', '2026-11-16 07:54:40'),
(716, 76, 372, 'Changed task status to Paused', '2026-11-16 07:54:41'),
(717, 76, 368, 'Changed task status to Paused', '2026-11-16 07:54:43'),
(718, 76, 374, 'Changed task status to Paused', '2026-11-16 07:54:45'),
(719, 76, 375, 'Changed task status to Paused', '2026-11-16 07:54:47'),
(720, 75, 369, 'Marked task complete and requested approval', '2026-11-16 07:56:08'),
(721, 70, 376, 'Created new task: 16 Nov Create a Hma post', '2026-11-16 07:58:56'),
(722, 70, 377, 'Created new task: Create Design for hma', '2026-11-16 08:00:12'),
(723, 70, 378, 'Created new task: Create a Post for Hma', '2026-11-16 08:01:25'),
(724, 70, 377, 'Updated task details', '2026-11-16 08:01:33'),
(725, 76, 378, 'Changed task status to Paused', '2026-11-16 08:12:04'),
(726, 76, 377, 'Changed task status to Paused', '2026-11-16 08:12:05'),
(727, 76, 376, 'Changed task status to Paused', '2026-11-16 08:12:08'),
(728, 75, 371, 'Marked task complete and requested approval', '2026-11-16 08:12:32'),
(731, 70, NULL, 'Deleted task ID: 332', '2026-11-16 08:17:56'),
(732, 70, NULL, 'Deleted task ID: 331', '2026-11-16 08:18:12'),
(733, 70, NULL, 'Deleted task ID: 366', '2026-11-16 08:19:03'),
(734, 70, NULL, 'Deleted task ID: 342', '2026-11-16 08:27:17'),
(735, 70, NULL, 'Deleted task ID: 344', '2026-11-16 08:27:35'),
(736, 71, 371, 'Approved task completion', '2026-11-16 08:32:28'),
(737, 71, 369, 'Approved task completion', '2026-11-16 08:33:32'),
(738, 70, 379, 'Created new task: Create Veeners Post Befor and After 16 November', '2026-11-16 08:37:50'),
(739, 71, 351, 'Approved task completion', '2026-11-16 08:38:30'),
(740, 70, 380, 'Created new task: Create a upper arch Rehabilition task', '2026-11-16 08:39:21'),
(741, 71, 381, 'Created new task: REEL CHANGES', '2026-11-16 08:42:29'),
(742, 71, 334, 'Approved task completion', '2026-11-16 08:44:13'),
(743, 74, 381, 'Marked task complete and requested approval', '2026-11-16 08:46:50'),
(744, 76, 364, 'Marked task complete and requested approval', '2026-11-16 08:53:38'),
(745, 71, 382, 'Created new task: Coming soon reel', '2026-11-16 09:07:23'),
(746, 70, 364, 'Updated task details', '2026-11-16 09:12:51'),
(747, 74, 382, 'Changed task status to Paused', '2026-11-16 09:16:59'),
(748, 71, 381, 'Approved task completion', '2026-11-16 09:21:22'),
(749, 76, 368, 'Marked task complete and requested approval', '2026-11-16 09:24:13'),
(750, 75, 380, 'Marked task complete and requested approval', '2026-11-16 09:40:10'),
(751, 76, 376, 'Marked task complete and requested approval', '2026-11-16 09:57:51'),
(752, 71, 367, 'Approved task completion', '2026-11-16 10:01:20'),
(753, 75, 379, 'Marked task complete and requested approval', '2026-11-16 10:06:21'),
(754, 71, 383, 'Created new task: reel covers', '2026-11-16 10:14:54'),
(755, 71, 384, 'Created new task: IV drip reel', '2026-11-16 10:18:55'),
(756, 74, 384, 'Changed task status to Paused', '2026-11-16 10:19:45'),
(757, 76, 383, 'Changed task status to Paused', '2026-11-16 10:22:48'),
(758, 71, 385, 'Created new task: scar subsicion reel', '2026-11-16 10:32:54'),
(759, 74, 385, 'Changed task status to Paused', '2026-11-16 10:33:26'),
(760, 71, 386, 'Created new task: REEL COVER', '2026-11-16 11:01:47'),
(761, 71, 368, 'Approved task completion', '2026-11-16 11:04:09'),
(762, 71, 376, 'Approved task completion', '2026-11-16 11:34:10'),
(763, 71, 387, 'Created new task: post design', '2026-11-16 12:15:47'),
(765, 71, 389, 'Created new task: AI VIDEOS', '2026-11-16 12:27:41'),
(766, 77, 390, 'Created new task: Video for Regal Dental', '2026-11-16 12:31:02'),
(767, 77, 391, 'Created new task: Carousel For Regal Dental Clinic Ad', '2026-11-16 12:34:48'),
(768, 71, 392, 'Created new task: smile makeover reel', '2026-11-16 12:40:37'),
(769, 71, 393, 'Created new task: AI REELS', '2026-11-16 12:41:28'),
(770, 71, 394, 'Created new task: SALON REELS', '2026-11-16 12:51:11'),
(771, 77, 395, 'Created new task: Static Image Post for Regal Dental', '2026-11-16 12:52:22'),
(772, 74, 389, 'Changed task status to Paused', '2026-11-17 05:12:28'),
(773, 74, 390, 'Changed task status to Paused', '2026-11-17 05:12:32'),
(774, 74, 392, 'Changed task status to Paused', '2026-11-17 05:12:33'),
(775, 74, 393, 'Changed task status to Paused', '2026-11-17 05:12:35'),
(776, 74, 394, 'Changed task status to Paused', '2026-11-17 05:12:38'),
(777, 70, 396, 'Created new task: BOOK YOUR APPOINTMENT  NAIL THERAPY STUDIO', '2026-11-17 05:19:06'),
(779, 70, 398, 'Created new task: Scaliing and Pollishing For Regal Dental Clinic', '2026-11-17 05:21:59'),
(780, 77, 399, 'Created new task: Static Post For Azure', '2026-11-17 05:56:02'),
(781, 71, 380, 'Approved task completion', '2026-11-17 06:12:27'),
(782, 71, 379, 'Approved task completion', '2026-11-17 06:12:58'),
(783, 74, 396, 'Marked task complete and requested approval', '2026-11-17 06:43:30'),
(784, 74, 394, 'Changed task status to In Progress', '2026-11-17 06:48:00'),
(785, 70, NULL, 'Deleted task ID: 347', '2026-11-17 06:48:10'),
(786, 70, NULL, 'Deleted task ID: 327', '2026-11-17 06:48:21'),
(787, 74, 394, 'Marked task complete and requested approval', '2026-11-17 07:38:19'),
(788, 74, 390, 'Changed task status to In Progress', '2026-11-17 07:44:29'),
(789, 71, 400, 'Created new task: post', '2026-11-17 08:31:39'),
(790, 71, 364, 'Approved task completion', '2026-11-17 08:31:43'),
(791, 69, 401, 'Created new task: reel cover', '2026-11-17 08:33:22'),
(792, 69, 402, 'Created new task: 2 carousal', '2026-11-17 08:54:03'),
(793, 70, 403, 'Created new task: Create a Desing for braces for regal dental clinic', '2026-11-17 08:54:15'),
(794, 70, 404, 'Created new task: Dental Implant Design for Regal Dental Clinic', '2026-11-17 08:56:02'),
(795, 69, 405, 'Created new task: carousal for my project', '2026-11-17 09:44:25'),
(796, 76, 391, 'Marked task complete and requested approval', '2026-11-17 10:27:01'),
(797, 74, 390, 'Marked task complete and requested approval', '2026-11-17 10:49:22'),
(798, 74, 384, 'Changed task status to In Progress', '2026-11-17 10:55:43'),
(799, 70, 395, 'Updated task details', '2026-11-17 11:30:52'),
(800, 70, 395, 'Approved task completion', '2026-11-17 11:30:56'),
(801, 70, 399, 'Updated task details', '2026-11-17 11:31:13'),
(802, 70, 399, 'Approved task completion', '2026-11-17 11:31:16'),
(803, 70, 390, 'Approved task completion', '2026-11-17 11:31:25'),
(804, 70, 391, 'Approved task completion', '2026-11-17 11:31:48'),
(805, 71, 406, 'Created new task: nail studio reels', '2026-11-17 11:58:20'),
(806, 74, 406, 'Changed task status to Paused', '2026-11-17 11:58:41'),
(807, 74, 384, 'Marked task complete and requested approval', '2026-11-17 12:30:37'),
(808, 74, 382, 'Changed task status to In Progress', '2026-11-17 12:35:08'),
(809, 71, 407, 'Created new task: salon reels 2', '2026-11-17 13:11:16'),
(810, 74, 407, 'Changed task status to Paused', '2026-11-17 13:11:43'),
(811, 74, 382, 'Marked task complete and requested approval', '2026-11-17 13:12:36'),
(812, 71, 394, 'Approved task completion', '2026-11-17 13:13:32'),
(813, 71, 408, 'Created new task: iv drip reel song change', '2026-11-17 13:17:32'),
(814, 76, 402, 'Changed task status to Paused', '2026-11-18 04:34:54'),
(815, 76, 401, 'Changed task status to Paused', '2026-11-18 04:34:55'),
(816, 76, 400, 'Changed task status to Paused', '2026-11-18 04:34:57'),
(818, 76, 386, 'Changed task status to Paused', '2026-11-18 04:35:03'),
(819, 75, 403, 'Marked task complete and requested approval', '2026-11-18 05:10:01'),
(820, 75, 404, 'Marked task complete and requested approval', '2026-11-18 05:11:09'),
(821, 75, 387, 'Marked task complete and requested approval', '2026-11-18 05:11:51'),
(822, 75, 398, 'Marked task complete and requested approval', '2026-11-18 05:12:49'),
(824, 70, 409, 'Created new task: 18 Nov Designs for Regal Dental Clinic', '2026-11-18 05:42:29'),
(825, 70, 410, 'Created new task: Create a Regal dental Design for Full Mouth Rehabilitation', '2026-11-18 05:44:33'),
(826, 74, 408, 'Marked task complete and requested approval', '2026-11-18 06:12:05'),
(827, 76, 400, 'Changed task status to In Progress', '2026-11-18 06:12:54'),
(828, 76, 400, 'Marked task complete and requested approval', '2026-11-18 06:13:20'),
(829, 77, 411, 'Created new task: Hair Removal Design - Dr Nabila', '2026-11-18 06:14:07'),
(830, 75, 409, 'Marked task complete and requested approval', '2026-11-18 06:20:05'),
(831, 76, 341, 'Marked task complete and requested approval', '2026-11-18 06:36:09'),
(832, 76, 350, 'Marked task complete and requested approval', '2026-11-18 06:36:14'),
(833, 77, 412, 'Created new task: Laser Hair Removal - Video - Dr Nabila', '2026-11-18 06:41:06'),
(834, 71, 413, 'Created new task: eyebrow lift before, after post', '2026-11-18 06:43:09'),
(835, 71, 414, 'Created new task: post design', '2026-11-18 06:45:11'),
(836, 74, 346, 'Changed task status to In Progress', '2026-11-18 07:21:58'),
(837, 74, 412, 'Changed task status to Paused', '2026-11-18 07:23:45'),
(838, 71, 409, 'Approved task completion', '2026-11-18 07:35:35'),
(839, 71, 408, 'Approved task completion', '2026-11-18 07:37:35'),
(840, 71, 415, 'Created new task: reel cover', '2026-11-18 07:38:11'),
(841, 76, 414, 'Marked task complete and requested approval', '2026-11-18 07:57:20'),
(842, 75, 411, 'Marked task complete and requested approval', '2026-11-18 08:00:00'),
(843, 77, 416, 'Created new task: Ad design - Laser Hair removal - Dr Nabila', '2026-11-18 08:00:58'),
(844, 71, 384, 'Approved task completion', '2026-11-18 08:02:38'),
(845, 71, 386, 'Updated task details', '2026-11-18 08:03:57'),
(846, 71, 385, 'Updated task details', '2026-11-18 08:04:30'),
(847, 71, 414, 'Approved task completion', '2026-11-18 08:11:37'),
(848, 71, 400, 'Approved task completion', '2026-11-18 08:13:17'),
(849, 71, 383, 'Updated task details', '2026-11-18 08:13:54'),
(850, 71, 407, 'Updated task details', '2026-11-18 08:20:31'),
(851, 71, 406, 'Updated task details', '2026-11-18 08:20:59'),
(852, 76, 378, 'Marked task complete and requested approval', '2026-11-18 08:25:54'),
(853, 75, 410, 'Marked task complete and requested approval', '2026-11-18 08:31:50'),
(854, 75, 416, 'Changed task status to Paused', '2026-11-18 08:31:52'),
(855, 71, 410, 'Approved task completion', '2026-11-18 08:35:41'),
(856, 71, 404, 'Approved task completion', '2026-11-18 08:36:33'),
(857, 71, 403, 'Approved task completion', '2026-11-18 08:37:13'),
(858, 71, 398, 'Approved task completion', '2026-11-18 08:37:52'),
(859, 76, 415, 'Marked task complete and requested approval', '2026-11-18 08:51:32');
INSERT INTO `activity_log` (`id`, `user_id`, `task_id`, `action`, `created_at`) VALUES
(860, 75, 416, 'Changed task status to In Progress', '2026-11-18 09:00:05'),
(861, 76, 386, 'Marked task complete and requested approval', '2026-11-18 09:22:51'),
(862, 70, NULL, 'Deleted task ID: 397', '2026-11-18 09:32:10'),
(863, 75, 416, 'Marked task complete and requested approval', '2026-11-18 09:32:47'),
(864, 76, 383, 'Marked task complete and requested approval', '2026-11-18 09:55:44'),
(865, 74, 346, 'Marked task complete and requested approval', '2026-11-18 09:56:34'),
(866, 76, 413, 'Changed task status to Paused', '2026-11-18 09:59:52'),
(867, 74, 412, 'Changed task status to In Progress', '2026-11-18 10:04:30'),
(868, 76, 413, 'Marked task complete and requested approval', '2026-11-18 10:30:28'),
(869, 71, 383, 'Approved task completion', '2026-11-18 10:32:57'),
(870, 71, 375, 'Updated task details', '2026-11-18 10:37:43'),
(871, 71, 374, 'Updated task details', '2026-11-18 10:38:11'),
(872, 71, 372, 'Updated task details', '2026-11-18 10:38:52'),
(873, 71, 373, 'Updated task details', '2026-11-18 10:39:57'),
(874, 74, 412, 'Marked task complete and requested approval', '2026-11-18 10:46:06'),
(875, 71, 417, 'Created new task: post design', '2026-11-18 10:47:05'),
(877, 74, 406, 'Marked task complete and requested approval', '2026-11-18 11:24:13'),
(878, 71, 419, 'Created new task: edit 2-3 reels', '2026-11-18 11:47:27'),
(879, 74, 419, 'Changed task status to Paused', '2026-11-18 11:47:49'),
(880, 74, 407, 'Changed task status to In Progress', '2026-11-18 11:54:52'),
(881, 74, 407, 'Marked task complete and requested approval', '2026-11-18 12:25:07'),
(883, 70, 421, 'Created new task: Create a Viral Reel Trend on Regal Dental Clinic', '2026-11-19 05:04:33'),
(884, 70, 422, 'Created new task: Create Video in Dy Sufyan Project', '2026-11-19 05:13:34'),
(885, 70, 421, 'Updated task details', '2026-11-19 05:13:43'),
(886, 74, 421, 'Changed task status to Paused', '2026-11-19 05:14:25'),
(887, 74, 422, 'Changed task status to Paused', '2026-11-19 05:14:27'),
(890, 70, 424, 'Created new task: Design For I8', '2026-11-19 06:05:04'),
(891, 70, 424, 'Updated task details', '2026-11-19 06:05:47'),
(892, 69, 425, 'Created new task: zsoule content', '2026-11-19 06:48:35'),
(893, 69, 297, 'Approved task completion', '2026-11-19 06:49:31'),
(894, 70, NULL, 'Deleted task ID: 269', '2026-11-19 06:50:19'),
(895, 70, NULL, 'Deleted task ID: 418', '2026-11-19 06:50:24'),
(896, 70, NULL, 'Deleted task ID: 248', '2026-11-19 06:50:27'),
(897, 70, NULL, 'Deleted task ID: 268', '2026-11-19 06:50:29'),
(898, 70, NULL, 'Deleted task ID: 388', '2026-11-19 06:50:31'),
(899, 77, 426, 'Created new task: Carousel - Azure Ad', '2026-11-19 09:02:37'),
(900, 76, 426, 'Marked task complete and requested approval', '2026-11-19 09:47:08'),
(901, 76, 424, 'Changed task status to Paused', '2026-11-19 09:47:12'),
(905, 74, 385, 'Marked task complete and requested approval', '2026-11-19 09:51:16'),
(906, 74, 370, 'Changed task status to In Progress', '2026-11-19 10:06:06'),
(907, 76, 372, 'Marked task complete and requested approval', '2026-11-19 10:22:14'),
(908, 71, 378, 'Approved task completion', '2026-11-19 10:42:56'),
(909, 74, 292, 'Marked task complete and requested approval', '2026-11-19 10:50:22'),
(910, 74, 323, 'Marked task complete and requested approval', '2026-11-19 10:50:36'),
(911, 74, 392, 'Marked task complete and requested approval', '2026-11-19 10:51:35'),
(912, 71, 413, 'Approved task completion', '2026-11-19 11:09:35'),
(913, 71, 341, 'Approved task completion', '2026-11-19 11:10:13'),
(914, 74, 370, 'Marked task complete and requested approval', '2026-11-19 11:23:00'),
(915, 70, 426, 'Approved task completion', '2026-11-19 11:55:34'),
(916, 70, 416, 'Approved task completion', '2026-11-19 11:55:44'),
(917, 70, 411, 'Approved task completion', '2026-11-19 11:55:59'),
(918, 71, 415, 'Approved task completion', '2026-11-19 12:21:33'),
(919, 71, 407, 'Approved task completion', '2026-11-19 12:45:34'),
(920, 71, 427, 'Created new task: salon hair color reel', '2026-11-19 12:46:35'),
(921, 71, 392, 'Approved task completion', '2026-11-19 12:46:43'),
(923, 70, 429, 'Created new task: Create a Regal Dental Clinic Video', '2026-11-19 12:47:41'),
(924, 74, 429, 'Marked task complete and requested approval', '2026-11-19 12:52:15'),
(925, 74, 427, 'Changed task status to Paused', '2026-11-19 12:52:45'),
(926, 71, 406, 'Approved task completion', '2026-11-19 12:53:24'),
(927, 71, 387, 'Approved task completion', '2026-11-19 12:53:38'),
(928, 71, 386, 'Approved task completion', '2026-11-19 12:53:49'),
(929, 71, 385, 'Approved task completion', '2026-11-19 12:53:58'),
(930, 71, 382, 'Approved task completion', '2026-11-19 12:54:05'),
(931, 70, 429, 'Updated task details', '2026-11-19 12:54:38'),
(932, 74, 429, 'Changed task status to Paused', '2026-11-19 12:54:45'),
(933, 74, 427, 'Changed task status to In Progress', '2026-11-19 12:54:48'),
(934, 71, 372, 'Approved task completion', '2026-11-19 12:55:24'),
(935, 71, 370, 'Approved task completion', '2026-11-19 12:58:32'),
(936, 71, 325, 'Approved task completion', '2026-11-19 12:59:34'),
(937, 71, 323, 'Approved task completion', '2026-11-19 13:00:44'),
(938, 71, 346, 'Approved task completion', '2026-11-19 13:02:27'),
(939, 71, 311, 'Approved task completion', '2026-11-19 13:03:06'),
(940, 74, 427, 'Marked task complete and requested approval', '2026-11-19 13:05:09'),
(941, 74, 422, 'Changed task status to In Progress', '2026-11-20 05:04:27'),
(943, 70, 431, 'Created new task: Create design for dr sufyan', '2026-11-20 05:26:59'),
(944, 71, 432, 'Created new task: nail art reel', '2026-11-20 06:04:56'),
(945, 74, 432, 'Changed task status to Paused', '2026-11-20 06:05:16'),
(946, 71, 417, 'Updated task details', '2026-11-20 06:08:20'),
(947, 71, 433, 'Created new task: azure reel', '2026-11-20 06:18:02'),
(948, 71, 307, 'Approved task completion', '2026-11-20 06:23:19'),
(949, 71, 303, 'Approved task completion', '2026-11-20 06:23:23'),
(950, 71, 220, 'Approved task completion', '2026-11-20 06:24:07'),
(951, 71, 232, 'Approved task completion', '2026-11-20 06:24:17'),
(952, 71, 246, 'Approved task completion', '2026-11-20 06:24:38'),
(953, 71, 255, 'Approved task completion', '2026-11-20 06:25:01'),
(954, 71, 292, 'Approved task completion', '2026-11-20 06:25:24'),
(955, 71, 427, 'Updated task details', '2026-11-20 06:25:42'),
(956, 71, 266, 'Approved task completion', '2026-11-20 06:26:11'),
(957, 71, 350, 'Updated task details', '2026-11-20 06:27:17'),
(958, 71, 260, 'Updated task details', '2026-11-20 06:28:40'),
(959, 71, 261, 'Approved task completion', '2026-11-20 06:30:02'),
(960, 71, 257, 'Approved task completion', '2026-11-20 06:30:53'),
(961, 71, 252, 'Approved task completion', '2026-11-20 06:31:05'),
(962, 71, 226, 'Approved task completion', '2026-11-20 06:31:45'),
(963, 71, 434, 'Created new task: post design', '2026-11-20 06:51:10'),
(964, 71, 435, 'Created new task: carbon laser treatment', '2026-11-20 06:58:32'),
(965, 71, 436, 'Created new task: acne scars treatment', '2026-11-20 06:59:57'),
(966, 76, 434, 'Changed task status to Pending', '2026-11-20 07:04:43'),
(967, 71, 437, 'Created new task: laser hair removal post', '2026-11-20 07:10:15'),
(968, 76, 434, 'Changed task status to Paused', '2026-11-20 07:11:40'),
(969, 77, 438, 'Created new task: Add Text on Video', '2026-11-20 07:12:55'),
(970, 74, 433, 'Changed task status to Paused', '2026-11-20 07:13:19'),
(971, 74, 438, 'Changed task status to Paused', '2026-11-20 07:13:20'),
(972, 71, 431, 'Updated task details', '2026-11-20 07:13:45'),
(973, 71, 439, 'Created new task: nails reel', '2026-11-20 07:17:25'),
(974, 74, 439, 'Changed task status to Paused', '2026-11-20 07:17:44'),
(975, 70, 440, 'Created new task: Aura by Casraj deal carosel', '2026-11-20 07:32:40'),
(976, 76, 440, 'Marked task complete and requested approval', '2026-11-20 07:49:53'),
(977, 74, 427, 'Changed task status to Paused', '2026-11-20 08:00:36'),
(978, 74, 422, 'Changed task status to Paused', '2026-11-20 08:00:41'),
(979, 70, 440, 'Approved task completion', '2026-11-20 08:01:39'),
(980, 74, 438, 'Changed task status to In Progress', '2026-11-20 08:08:56'),
(981, 75, 417, 'Marked task complete and requested approval', '2026-11-20 08:14:36'),
(982, 70, NULL, 'Deleted task ID: 428', '2026-11-20 08:26:38'),
(983, 76, 431, 'Marked task complete and requested approval', '2026-11-20 08:52:50'),
(985, 70, NULL, 'Deleted task ID: 430', '2026-11-20 08:55:27'),
(986, 74, 438, 'Marked task complete and requested approval', '2026-11-20 09:02:33'),
(987, 76, 435, 'Marked task complete and requested approval', '2026-11-20 09:09:49'),
(988, 76, 434, 'Marked task complete and requested approval', '2026-11-20 09:22:20'),
(989, 70, 434, 'Updated task details', '2026-11-20 09:23:07'),
(990, 76, 436, 'Marked task complete and requested approval', '2026-11-20 09:23:23'),
(991, 76, 434, 'Changed task status to Paused', '2026-11-20 09:23:47'),
(992, 70, 441, 'Created new task: Create a Regal Dental Clinic 20 Nov Video', '2026-11-20 09:40:01'),
(993, 70, 442, 'Created new task: Creat a Regal Dental Clinic Video', '2026-11-20 09:46:13'),
(994, 74, 442, 'Changed task status to Paused', '2026-11-20 10:03:44'),
(995, 74, 441, 'Changed task status to Paused', '2026-11-20 10:03:45'),
(996, 76, 437, 'Marked task complete and requested approval', '2026-11-20 10:10:14'),
(997, 71, 443, 'Created new task: REEL COVERS', '2026-11-20 10:21:39'),
(998, 74, 439, 'Marked task complete and requested approval', '2026-11-20 10:42:22'),
(999, 74, 427, 'Marked task complete and requested approval', '2026-11-20 11:01:44'),
(1000, 71, 431, 'Approved task completion', '2026-11-20 11:21:20'),
(1001, 74, 429, 'Changed task status to In Progress', '2026-11-20 11:36:49'),
(1002, 75, 425, 'Marked task complete and requested approval', '2026-11-20 12:00:38'),
(1003, 70, 438, 'Approved task completion', '2026-11-20 12:06:35'),
(1004, 74, 429, 'Marked task complete and requested approval', '2026-11-20 12:46:35'),
(1005, 74, 260, 'Marked task complete and requested approval', '2026-11-23 05:06:08'),
(1006, 74, 433, 'Changed task status to In Progress', '2026-11-23 05:11:30'),
(1007, 70, 444, 'Created new task: Create Skin Radiance Videos 23', '2026-11-23 05:17:46'),
(1008, 76, 350, 'Marked task complete and requested approval', '2026-11-23 06:23:26'),
(1010, 70, NULL, 'Deleted task ID: 423', '2026-11-23 06:46:24'),
(1011, 74, 444, 'Marked task complete and requested approval', '2026-11-23 06:47:19'),
(1012, 76, 373, 'Marked task complete and requested approval', '2026-11-23 07:08:57'),
(1013, 71, 445, 'Created new task: changes in post design', '2026-11-23 07:18:31'),
(1014, 71, 437, 'Approved task completion', '2026-11-23 07:18:44'),
(1015, 71, 436, 'Approved task completion', '2026-11-23 07:20:57'),
(1016, 71, 435, 'Approved task completion', '2026-11-23 07:21:39'),
(1017, 76, 443, 'Marked task complete and requested approval', '2026-11-23 07:32:05'),
(1018, 76, 445, 'Marked task complete and requested approval', '2026-11-23 07:36:51'),
(1019, 77, 446, 'Created new task: Ad Design For Azure', '2026-11-23 07:39:09'),
(1020, 74, 433, 'Marked task complete and requested approval', '2026-11-23 08:03:56'),
(1021, 76, 446, 'Marked task complete and requested approval', '2026-11-23 08:23:54'),
(1022, 71, 447, 'Created new task: AI REELS', '2026-11-23 09:04:39'),
(1023, 74, 447, 'Changed task status to Paused', '2026-11-23 09:06:21'),
(1024, 74, 393, 'Marked task complete and requested approval', '2026-11-23 09:06:38'),
(1025, 71, 448, 'Created new task: reel covers', '2026-11-23 09:08:07'),
(1026, 76, 434, 'Changed task status to In Progress', '2026-11-23 09:13:54'),
(1027, 71, 445, 'Approved task completion', '2026-11-23 09:21:40'),
(1028, 71, 449, 'Created new task: reel cover', '2026-11-23 09:22:14'),
(1029, 71, 450, 'Created new task: post design', '2026-11-23 09:31:59'),
(1030, 71, 451, 'Created new task: edit reels', '2026-11-23 09:57:53'),
(1031, 74, 451, 'Changed task status to Paused', '2026-11-23 09:59:10'),
(1032, 71, 350, 'Approved task completion', '2026-11-23 10:00:14'),
(1033, 76, 377, 'Marked task complete and requested approval', '2026-11-23 10:05:16'),
(1034, 76, 434, 'Marked task complete and requested approval', '2026-11-23 10:06:58'),
(1035, 76, 377, 'Changed task status to Paused', '2026-11-23 10:08:12'),
(1036, 76, 449, 'Changed task status to Paused', '2026-11-23 10:18:36'),
(1037, 70, NULL, 'Deleted task ID: 420', '2026-11-23 10:19:25'),
(1038, 74, 337, 'Marked task complete and requested approval', '2026-11-23 10:46:27'),
(1039, 74, 421, 'Marked task complete and requested approval', '2026-11-23 12:18:56'),
(1040, 74, 432, 'Marked task complete and requested approval', '2026-11-23 13:04:44'),
(1041, 70, 452, 'Created new task: Create a regal dental clinic viral reel', '2026-11-24 04:48:04'),
(1042, 70, 453, 'Created new task: Create task for azure', '2026-11-24 04:49:34'),
(1043, 70, 454, 'Created new task: Create a Scalling and Polishing Designs', '2026-11-24 04:52:40'),
(1044, 74, 452, 'Changed task status to Paused', '2026-11-24 04:56:08'),
(1045, 74, 453, 'Changed task status to Paused', '2026-11-24 04:56:11'),
(1046, 74, 422, 'Changed task status to In Progress', '2026-11-24 04:59:15'),
(1048, 70, 456, 'Created new task: Create a Zsoul Design', '2026-11-24 05:22:56'),
(1049, 69, 457, 'Created new task: zsoule cover', '2026-11-24 05:41:02'),
(1050, 69, 458, 'Created new task: ads active', '2026-11-24 05:45:07'),
(1051, 69, 459, 'Created new task: ads camp', '2026-11-24 05:49:19'),
(1052, 69, 460, 'Created new task: azure physio therapy and behaviour', '2026-11-24 05:50:50'),
(1053, 74, 422, 'Marked task complete and requested approval', '2026-11-24 06:07:49'),
(1054, 74, 451, 'Changed task status to In Progress', '2026-11-24 06:11:58'),
(1055, 74, 419, 'Changed task status to In Progress', '2026-11-24 06:12:04'),
(1056, 77, 461, 'Created new task: Ad Design for Skin Radiance', '2026-11-24 06:28:31'),
(1057, 76, 457, 'Marked task complete and requested approval', '2026-11-24 06:28:43'),
(1058, 69, 462, 'Created new task: coaching', '2026-11-24 06:49:32'),
(1059, 77, 463, 'Created new task: Announcement Ad Design - Celestial', '2026-11-24 07:07:46'),
(1060, 76, 461, 'Marked task complete and requested approval', '2026-11-24 07:22:00'),
(1061, 74, 451, 'Marked task complete and requested approval', '2026-11-24 07:34:45'),
(1062, 70, 464, 'Created new task: Create design for dr sufyan', '2026-11-24 07:36:02'),
(1063, 74, 419, 'Marked task complete and requested approval', '2026-11-24 07:36:55'),
(1064, 76, 463, 'Marked task complete and requested approval', '2026-11-24 09:07:20'),
(1065, 74, 464, 'Marked task complete and requested approval', '2026-11-24 09:17:47'),
(1066, 74, 453, 'Changed task status to In Progress', '2026-11-24 10:26:28'),
(1067, 77, 461, 'Approved task completion', '2026-11-24 11:07:01'),
(1068, 77, 446, 'Approved task completion', '2026-11-24 11:07:27'),
(1069, 77, 463, 'Approved task completion', '2026-11-24 11:07:31'),
(1071, 70, NULL, 'Deleted task ID: 465', '2026-11-25 05:01:37'),
(1072, 74, 453, 'Marked task complete and requested approval', '2026-11-25 05:02:03'),
(1073, 70, 466, 'Created new task: Create after and Before for hma', '2026-11-25 05:03:40'),
(1074, 70, 467, 'Created new task: Create Desings for Sunrise', '2026-11-25 05:04:24'),
(1075, 70, 468, 'Created new task: Create a Video for Hma 25 Nov', '2026-11-25 05:05:03'),
(1076, 76, 456, 'Marked task complete and requested approval', '2026-11-25 05:09:56'),
(1077, 70, 469, 'Created new task: Create design for dr sufyan', '2026-11-25 05:18:00'),
(1078, 74, 468, 'Changed task status to Paused', '2026-11-25 05:48:14'),
(1079, 69, 425, 'Approved task completion', '2026-11-25 06:15:28'),
(1080, 69, 470, 'Created new task: posting content', '2026-11-25 06:16:34'),
(1081, 76, 466, 'Marked task complete and requested approval', '2026-11-25 06:22:25'),
(1082, 85, 471, 'Created new task: Ad Post - Train By Ali', '2026-11-25 06:23:45'),
(1083, 76, 471, 'Marked task complete and requested approval', '2026-11-25 07:16:03'),
(1084, 85, 471, 'Updated task details', '2026-11-25 07:43:20'),
(1085, 76, 467, 'Marked task complete and requested approval', '2026-11-25 07:50:38'),
(1086, 75, 454, 'Marked task complete and requested approval', '2026-11-25 07:59:18'),
(1087, 71, 470, 'Updated task details', '2026-11-25 08:13:45'),
(1088, 69, 472, 'Created new task: the premium clinic', '2026-11-25 08:25:22'),
(1089, 76, 469, 'Marked task complete and requested approval', '2026-11-25 08:36:08'),
(1090, 71, 469, 'Approved task completion', '2026-11-25 09:07:58'),
(1091, 71, 464, 'Approved task completion', '2026-11-25 09:08:47'),
(1092, 71, 422, 'Approved task completion', '2026-11-25 09:10:09'),
(1093, 69, 473, 'Created new task: tiktok posting', '2026-11-25 09:20:57'),
(1094, 69, 474, 'Created new task: reels remaing', '2026-11-25 09:26:40'),
(1102, 70, NULL, 'Deleted task ID: 481', '2026-11-25 09:28:35'),
(1103, 70, NULL, 'Deleted task ID: 480', '2026-11-25 09:28:38'),
(1104, 70, NULL, 'Deleted task ID: 479', '2026-11-25 09:28:41'),
(1105, 70, NULL, 'Deleted task ID: 478', '2026-11-25 09:28:45'),
(1106, 70, NULL, 'Deleted task ID: 477', '2026-11-25 09:28:47'),
(1107, 70, NULL, 'Deleted task ID: 476', '2026-11-25 09:28:52'),
(1108, 70, NULL, 'Deleted task ID: 475', '2026-11-25 09:28:56'),
(1109, 71, 482, 'Created new task: REEL COVER', '2026-11-25 09:29:58'),
(1110, 76, 374, 'Marked task complete and requested approval', '2026-11-25 09:32:22'),
(1111, 76, 482, 'Marked task complete and requested approval', '2026-11-25 09:39:35'),
(1112, 74, 474, 'Changed task status to Paused', '2026-11-25 09:41:34'),
(1113, 75, 450, 'Marked task complete and requested approval', '2026-11-25 09:44:49'),
(1114, 70, 483, 'Created new task: Create a Skin Radiance Viral Reels 25 Nov', '2026-11-25 09:52:01'),
(1115, 70, 484, 'Created new task: Create design for dr sufyan 25 Nov', '2026-11-25 09:55:43'),
(1116, 76, 484, 'Marked task complete and requested approval', '2026-11-25 10:03:32'),
(1117, 71, 485, 'Created new task: reel covers', '2026-11-25 10:19:21'),
(1118, 71, 389, 'Updated task details', '2026-11-25 10:20:16'),
(1119, 71, 484, 'Approved task completion', '2026-11-25 10:20:56'),
(1120, 74, 483, 'Marked task complete and requested approval', '2026-11-25 10:23:59'),
(1121, 76, 424, 'Marked task complete and requested approval', '2026-11-25 10:31:30'),
(1122, 74, 389, 'Changed task status to Pending', '2026-11-25 10:33:53'),
(1123, 75, 448, 'Marked task complete and requested approval', '2026-11-25 10:48:27'),
(1124, 70, NULL, 'Deleted task ID: 455', '2026-11-25 10:49:54'),
(1125, 71, 433, 'Approved task completion', '2026-11-25 11:05:38'),
(1126, 71, 417, 'Approved task completion', '2026-11-25 11:07:33'),
(1127, 71, 450, 'Approved task completion', '2026-11-25 11:08:12'),
(1128, 71, 453, 'Approved task completion', '2026-11-25 11:09:15'),
(1129, 71, 373, 'Approved task completion', '2026-11-25 11:15:12'),
(1130, 71, 374, 'Approved task completion', '2026-11-25 11:22:16'),
(1131, 71, 443, 'Approved task completion', '2026-11-25 11:52:02'),
(1132, 71, 466, 'Approved task completion', '2026-11-25 12:11:56'),
(1133, 71, 434, 'Approved task completion', '2026-11-25 12:13:18'),
(1134, 70, 486, 'Created new task: Video for i8', '2026-11-26 09:20:12'),
(1135, 70, 486, 'Updated task details', '2026-11-26 09:20:44'),
(1136, 70, 486, 'Updated task details', '2026-11-26 09:20:55'),
(1137, 70, 486, 'Updated task details', '2026-11-26 09:21:06'),
(1138, 71, 483, 'Approved task completion', '2026-11-26 09:29:12'),
(1139, 71, 482, 'Approved task completion', '2026-11-26 09:29:37'),
(1140, 71, 470, 'Approved task completion', '2026-11-26 09:30:06'),
(1141, 71, 467, 'Approved task completion', '2026-11-26 09:30:43'),
(1142, 71, 487, 'Created new task: post design', '2026-11-26 09:31:50'),
(1143, 71, 457, 'Approved task completion', '2026-11-26 09:32:27'),
(1144, 71, 456, 'Approved task completion', '2026-11-26 09:32:49'),
(1145, 71, 454, 'Approved task completion', '2026-11-26 09:33:08'),
(1146, 71, 448, 'Approved task completion', '2026-11-26 09:34:42'),
(1147, 71, 444, 'Approved task completion', '2026-11-26 09:35:05'),
(1148, 71, 432, 'Approved task completion', '2026-11-26 09:35:35'),
(1149, 71, 429, 'Approved task completion', '2026-11-26 09:37:00'),
(1150, 71, 427, 'Approved task completion', '2026-11-26 09:37:14'),
(1151, 71, 424, 'Approved task completion', '2026-11-26 09:38:01'),
(1152, 71, 421, 'Approved task completion', '2026-11-26 09:38:45'),
(1153, 71, 412, 'Approved task completion', '2026-11-26 09:39:08'),
(1154, 71, 396, 'Approved task completion', '2026-11-26 09:39:16'),
(1155, 71, 337, 'Approved task completion', '2026-11-26 09:45:35'),
(1156, 71, 488, 'Created new task: changes in reel', '2026-11-26 09:46:34'),
(1157, 71, 393, 'Approved task completion', '2026-11-26 09:48:00'),
(1158, 71, 314, 'Approved task completion', '2026-11-26 09:48:52'),
(1159, 74, 488, 'Changed task status to Paused', '2026-11-26 09:54:54'),
(1160, 74, 486, 'Changed task status to Paused', '2026-11-26 09:54:56'),
(1161, 71, 489, 'Created new task: changes in reel', '2026-11-26 10:06:59'),
(1162, 74, 488, 'Changed task status to In Progress', '2026-11-26 10:07:40'),
(1163, 74, 489, 'Marked task complete and requested approval', '2026-11-26 10:14:30'),
(1164, 74, 488, 'Marked task complete and requested approval', '2026-11-26 10:20:40'),
(1165, 70, 490, 'Created new task: Create a Video for i8', '2026-11-26 11:06:41'),
(1166, 70, 491, 'Created new task: Create  a task for regal dental clinic dental reel', '2026-11-26 11:35:37'),
(1167, 75, 491, 'Marked task complete and requested approval', '2026-11-26 11:36:16'),
(1168, 74, 490, 'Changed task status to Paused', '2026-11-26 11:36:50'),
(1169, 69, 472, 'Updated task details', '2026-11-26 11:54:53'),
(1170, 71, NULL, 'Deleted task ID: 231', '2026-11-26 11:55:31'),
(1171, 77, 460, 'Marked task complete and requested approval', '2026-11-26 12:13:47'),
(1172, 77, 459, 'Changed task status to Paused', '2026-11-26 12:13:54'),
(1173, 77, 458, 'Marked task complete and requested approval', '2026-11-26 12:13:59'),
(1174, 77, 459, 'Changed task status to Pending', '2026-11-26 12:28:54'),
(1175, 77, 459, 'Marked task complete and requested approval', '2026-11-26 12:29:15'),
(1176, 77, 462, 'Marked task complete and requested approval', '2026-11-30 04:54:09'),
(1177, 70, 492, 'Created new task: one complete procdure and showing all steps  dental treatment No face show', '2026-11-30 04:54:11'),
(1178, 85, 471, 'Approved task completion', '2026-11-30 04:55:15'),
(1179, 70, 493, 'Created new task: Create a Video for The Pointee', '2026-11-30 04:57:00'),
(1180, 76, 377, 'Marked task complete and requested approval', '2026-11-30 04:58:55'),
(1181, 70, 492, 'Updated task details', '2026-11-30 05:06:55'),
(1182, 70, 494, 'Created new task: Create a Design for the Pointee', '2026-11-30 05:09:17'),
(1183, 70, 493, 'Updated task details', '2026-11-30 05:09:27'),
(1184, 70, 495, 'Created new task: Create a Before and After for Regal Dental Clinic', '2026-11-30 05:13:04'),
(1185, 76, 375, 'Marked task complete and requested approval', '2026-11-30 05:20:51'),
(1186, 75, 495, 'Marked task complete and requested approval', '2026-11-30 06:03:53'),
(1187, 76, 485, 'Marked task complete and requested approval', '2026-11-30 06:20:27'),
(1188, 71, 496, 'Created new task: 9 POST DESIGNS', '2026-11-30 06:47:16'),
(1189, 76, 487, 'Marked task complete and requested approval', '2026-11-30 06:54:54'),
(1190, 71, 472, 'Updated task details', '2026-11-30 07:34:17'),
(1191, 69, 497, 'Created new task: ads changes', '2026-11-30 08:04:58'),
(1192, 70, 498, 'Created new task: Create Designs for Hma', '2026-11-30 08:38:42'),
(1193, 71, 499, 'Created new task: 3 POSTS DESIGN', '2026-11-30 09:18:33'),
(1194, 71, 500, 'Created new task: 3 POSTS DESIGN', '2026-11-30 09:19:26'),
(1195, 76, 496, 'Marked task complete and requested approval', '2026-11-30 09:29:09'),
(1196, 76, 498, 'Changed task status to Paused', '2026-11-30 09:29:16'),
(1197, 76, 500, 'Marked task complete and requested approval', '2026-11-30 09:51:34'),
(1198, 85, 501, 'Created new task: Ad Design - Aura - New Year', '2026-11-30 10:08:01'),
(1199, 70, 502, 'Created new task: Create design for Lamha', '2026-11-30 10:09:49'),
(1200, 77, 497, 'Marked task complete and requested approval', '2026-11-30 10:27:45'),
(1201, 71, 502, 'Updated task details', '2026-11-30 10:29:59'),
(1202, 71, 500, 'Approved task completion', '2026-11-30 11:06:39'),
(1203, 75, 501, 'Marked task complete and requested approval', '2026-11-30 12:37:48'),
(1204, 76, 502, 'Marked task complete and requested approval', '2026-12-01 06:33:10'),
(1205, 70, 503, 'Created new task: Create a add For Jugno salon', '2026-12-01 06:34:14'),
(1206, 70, 504, 'Created new task: Create a 6 Post for saira Salaon', '2026-12-01 07:03:24'),
(1207, 70, 505, 'Created new task: Create Saira Saloon Facebook Cover', '2026-12-01 07:29:41'),
(1208, 76, 503, 'Marked task complete and requested approval', '2026-12-01 08:19:17'),
(1209, 76, 504, 'Marked task complete and requested approval', '2026-12-01 09:22:18'),
(1210, 70, 506, 'Created new task: Create 3 post of Prememium', '2026-12-01 09:37:41');

-- --------------------------------------------------------

--
-- Table structure for table `attendance_logs`
--

CREATE TABLE `attendance_logs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` int(11) NOT NULL,
  `organization_id` int(11) DEFAULT NULL,
  `session_key` char(64) NOT NULL,
  `login_at` datetime NOT NULL,
  `logout_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attendance_logs`
--

INSERT INTO `attendance_logs` (`id`, `user_id`, `organization_id`, `session_key`, `login_at`, `logout_at`) VALUES
(1, 70, 3, '7ef5a17d1d91ed9e1ced838b5b4e9fb22e02f23b7e3f2a5203e67a368cca349c', '2026-10-30 16:59:31', NULL),
(2, 70, 3, '55eba64e4b401aa0dc70976dfc61d07353ccbec25f5ecaa720f463ca61be7cf4', '2026-10-30 17:03:29', '2026-10-30 17:07:37'),
(3, 72, 3, 'ab087f25a43124cb3854f51ada23801f82f136759cc13d6f72bcbeae52a4f570', '2026-10-30 17:06:44', '2026-10-30 17:38:13'),
(4, 71, 3, '87f4ced8924343012be0f670c2f1a08038f9ebc4d65b9a398f6275733a1c4d59', '2026-10-30 17:07:41', '2026-10-30 18:01:30'),
(5, 70, 3, '78d3e86fd4eb936de4acca3a18ce14f09d628b9613703d74df104dd274d45b36', '2026-10-30 17:23:04', NULL),
(6, 70, 3, '11c4ca6998a9f1448b2517a3c4ffa8fd77ea6d8cd7cc08b138474399d621b750', '2026-10-30 17:38:35', '2026-10-30 17:57:29'),
(7, 74, 3, '53ee7099f86d4579126332f25461c957af52b8cc8e346499fedaed094c68fc9b', '2026-10-30 17:44:37', '2026-10-30 17:47:58'),
(8, 76, 3, '6383959042b8bbb642a2e9f90c9b557ad8072785f208bda1b358e57d66f2b191', '2026-10-30 17:47:58', '2026-10-30 17:48:10'),
(9, 71, 3, '599a8e429974a886225373f816f1c18e1538c6b3fb896ac78d93c910b8dccc26', '2026-10-30 17:48:14', '2026-10-30 17:48:17'),
(10, 74, 3, '6e2eaebed209801dcf38b8ffcafe02ea905114798c8b80998e78285340bd9221', '2026-10-30 17:48:27', '2026-10-30 17:48:41'),
(11, 75, 3, 'c7a760905c878ec4f8ac1e7dbc0a3665c7a1c48df3885b6a91a28bc7c6715591', '2026-10-30 17:48:44', '2026-10-30 17:48:54'),
(12, 75, 3, 'ca88bfa554faaa3a3aa27260aa3aeaecce8d99c0ed75f7a895fdc8e7c8329b1e', '2026-10-30 17:48:54', NULL),
(13, 70, 3, 'd1153bd8b6858ca9b2a0828b4aece764a0d38df6165a33be54256f66dd041fd3', '2026-10-30 21:49:13', '2026-10-30 21:49:26'),
(14, 70, 3, 'b6fd66e933e00ab036d3d02deb75bd6c7eaa8c077826d615a0c5e586b1af018c', '2026-10-30 21:49:38', NULL),
(15, 70, 3, 'cb5a8992b62523a86ab537720a9d00a408377bb0c2de1406137632eb53ae8271', '2026-11-01 18:08:33', '2026-11-01 20:43:54'),
(16, 71, 3, '5960cfeee169f1bb5ceeda3b8905e811823ce5447ad7abc57a00aa3781f79a1d', '2026-11-01 20:44:01', '2026-11-01 21:00:17'),
(17, 70, 3, 'afded600505821b2afa8c3b55e0b461fbb61022f7608eab2af1400894cce48a2', '2026-11-01 21:00:25', '2026-11-01 21:27:24'),
(18, 71, 3, 'a4e9f2e6a0e3a9355088da3c4dc1b496a709b2788f7ec6af5b3ec889ab8f373b', '2026-11-01 21:27:28', '2026-11-01 21:27:34'),
(19, 70, 3, '6172afd0c9e618aad0108c5b498e75e11acd919d5f5e79805f4a6a229c8ec004', '2026-11-01 21:27:41', '2026-11-01 21:48:26'),
(20, 71, 3, 'ae915eae2a2c3f407cbeb5d1bb94f0aeeefef400b229abe55c63a1f7efbf0661', '2026-11-01 21:48:32', '2026-11-01 21:49:02'),
(21, 70, 3, '412b9a3595b52385237eeb797ce3be6fb62daefd8cf329b3c9154af6cb620bb3', '2026-11-01 21:49:11', NULL),
(22, 70, 3, '378278940d80dcb22132aaa5f26c1cbfaeed415149e18e6688edc35e437c74f5', '2026-11-01 22:10:43', '2026-11-01 22:11:15'),
(23, 74, 3, '6f6694fc6774cb68c4b138891adedd23863ef304d2833e2debd194e9279219eb', '2026-11-01 22:11:26', '2026-11-01 22:12:49'),
(24, 74, 3, '91ec68ad1e9fa74cc321f35bb1e2dbb78dc33775974cb84e093d89bf04d387ab', '2026-11-01 23:50:43', '2026-11-02 00:34:11'),
(25, 71, 3, 'ec91e8c3388ef636f30b6a3d264a2893e0e197d609d50d328e9bb9efc86e8136', '2026-11-02 00:34:14', NULL),
(26, 74, 3, '50b529cf2b26a50a08c7c8e63fddcd1c03da01214d0905d63347b732479644fe', '2026-11-02 10:07:56', NULL),
(27, 77, 3, '3c406e19758e7bc13622bfaf1705a31b3cc960e49830279322054b30afa4d31d', '2026-11-02 10:10:03', '2026-11-02 11:36:42'),
(28, 75, 3, 'f7239ec7703437df1bc8a0059955e1e070b9558211802d602ff270b7a19afeb9', '2026-11-02 10:12:00', NULL),
(29, 77, 3, '6b69cd3a31eab3582fb93c1b5dfc8f92d1f21b366887d327bf3716e4fad60b50', '2026-11-02 10:12:35', NULL),
(30, 69, 3, 'e93e1085a467db92e4c0caaa6defa199827c3e9fd5bf518dfdcb45ecdbc7705a', '2026-11-02 11:30:07', NULL),
(31, 70, 3, '73ceace9ea8a7eaa355746dbb9499f638cc74e9e4da25f28661b14f9f8468d97', '2026-11-02 11:37:02', NULL),
(32, 78, 3, '885127f96c5fe29ae597d0aebb9e89e0f09db274c88813ac1486c952bed95633', '2026-11-02 11:46:02', NULL),
(33, 71, 3, 'f53a02ddf97ce5d5b844f6c2d5daefb34369c4b32abcdfdbf02a4941b09513a3', '2026-11-02 12:34:15', '2026-11-02 15:01:01'),
(34, 71, 3, 'f8d950979572f0283cfba7e664aa21e56167dc78f7a85dcfb55c14f97805754c', '2026-11-02 12:57:05', '2026-11-02 12:57:36'),
(35, 78, 3, '57b1bc3227c8bc6d4f35ecc62aa1eb7b7c56f959358852224fac279ecd246951', '2026-11-02 13:24:51', '2026-11-02 13:34:25'),
(36, 78, 3, '69f36c0a6acf430ebb78ab1d6018a31439845a52fc7a6dd2c0aa6752310b400f', '2026-11-02 13:34:41', '2026-11-02 14:59:20'),
(37, 77, 3, '35db9f59f10691c550e8bcbba1eaea25a6c4eaa67ad9a13ff6b5bd64f12d4ad6', '2026-11-02 13:54:39', NULL),
(38, 77, 3, '5732c4e8aaa06165423bbec92473bfc4d77926cbce5d0cb13c13e822bebe6b9f', '2026-11-02 14:59:32', '2026-11-02 14:59:49'),
(39, 71, 3, 'bb352b5f50953afb9637e42ac00c7b3eddeaaf17da6eb3195a4fd12a4c439a8d', '2026-11-02 14:59:52', '2026-11-03 09:09:29'),
(40, 71, 3, 'bf659bf8ad8e3955a28d4f99d178752f8d4c4953a765eaee1278c9acaa89d321', '2026-11-02 15:01:01', NULL),
(41, 69, 3, 'ca89a22c2e34bfbe9c893a5978fac928f1ae43635f05cfb007d0b3a0d6ac3706', '2026-11-02 16:20:31', NULL),
(42, 77, 3, '09e19b7d1a1b877176b6dfac55ec701fa3ec545e833f5d6e869e36c1ab2431df', '2026-11-02 17:34:49', '2026-11-03 09:22:17'),
(43, 70, 3, '0ab6313a5b3813e24c10ae64956b1c298d952963b8a2c4581e48c7afeb261975', '2026-11-03 09:08:12', NULL),
(44, 77, 3, '460be0d7fc239064b918cb0442562b5abf08419c35792fd7f5d35431a3500c24', '2026-11-03 09:09:34', '2026-11-03 09:09:35'),
(45, 77, 3, '909dd339017c6ecdeea09c3611f49eba1dac0583daf480f19945a8da88c8ae24', '2026-11-03 09:09:38', NULL),
(46, 77, 3, '9ed90b5eef1a69e161165cc7f605473e50fcb4556359c5e1a10fccdebb2fb12a', '2026-11-03 09:22:17', NULL),
(47, 74, 3, 'd07238fab985b6ffb2aaac3b6daaa6335c7572477d1504fe874a2f7e79b5184e', '2026-11-03 09:25:43', NULL),
(48, 75, 3, '41cc05a7f9d1245468dc6de946326e0d29aed5dadf6693ff5191a17f9199de2e', '2026-11-03 09:59:16', '2026-11-03 14:53:48'),
(49, 69, 3, '7ecc26a0ea6f5a4de09d3d0b63ebef0101a5882854213e39f39748219beff5ed', '2026-11-03 10:06:52', NULL),
(50, 71, 3, '5b96018d6d8236be14b538ba4ffdab047152b32c9fe3beaabab0ee2dab8b2d04', '2026-11-03 12:08:42', NULL),
(51, 75, 3, '924d9d6edba7aabad93bcf9c5a92c6af1bbc87db529ff30ec4506c710e5d7a2b', '2026-11-03 14:53:48', NULL),
(52, 70, 3, '2b5aaa75ffa46be9dedd5ad4a7077b8613758b4450444e752b3e99a5264bca86', '2026-11-03 15:14:26', '2026-11-03 18:24:53'),
(53, 69, 3, '7f4cc81f57c62062a21e2341e39988de4f857b5b0821942a758d21cebf8e0c8b', '2026-11-03 16:11:41', NULL),
(54, 77, 3, '65bae1b08cbe84c621e2ee3cfcd95e1b4666e5aff860423292c05a302a359326', '2026-11-03 16:16:59', '2026-11-03 16:33:53'),
(55, 77, 3, '5a20de4ac5d97e327f466ba23bdc424f879c6e63470f731d619f6ee49fb1e2ae', '2026-11-03 16:34:31', NULL),
(56, 77, 3, 'd3657c542e98a385d56f5e5f8f98846a7e4c8e6f3aa03a2f87f8b44d8a2d1b41', '2026-11-03 16:54:22', NULL),
(57, 77, 3, 'f655a438756f42db32da97f6fd921ef9763f54331bfff01d07b96802e57793f0', '2026-11-03 18:01:14', NULL),
(58, 70, 3, 'cc2f4c92c4b30364686af4046b1a69d0bcddcc100308efe7edfcd318329e6947', '2026-11-04 00:07:40', NULL),
(59, 70, 3, '646028e600b3997392d4fb76a158870f74181984b2300a4c700c6472fe3cd12f', '2026-11-04 09:22:28', NULL),
(60, 70, 3, '3bbccac65f27ad9b27bc03b29e62359cc85e108fef095597aad178625f46da81', '2026-11-04 09:22:45', NULL),
(61, 77, 3, '1d589a54bfdd946bfd44666e96bc32762ecea36db8580f9dfd1f4eb25d8e503f', '2026-11-04 09:23:42', NULL),
(62, 74, 3, '264aa393458a0181c8cfd6c33fa6454a9c77f81debf3bc917b2df37f3cdfc018', '2026-11-04 09:36:16', NULL),
(63, 69, 3, 'b79f16aef00d4fe835dce071a45c167d22a316d2669dc89278fb04e1875bfb4a', '2026-11-04 09:41:41', NULL),
(64, 75, 3, '69cd0e0c51f657f156a41fff0106d6a4f00e777b4976798e777cb59ca50c187d', '2026-11-04 09:50:06', NULL),
(65, 71, 3, '2b4378f4dbbbfdab5c5bc552a9390f40bb5673deaecaab51b76d50671f0ef4e5', '2026-11-04 11:36:04', NULL),
(66, 74, 3, 'a986e0888a8bd9b8a40dace9494e6e3ca47fd8e30f1160ce881b677ec7c8c002', '2026-11-04 11:48:18', NULL),
(67, 77, 3, '76960d4d649870e7aba911b426f02b6f8d600482c7c98ecaa6c52b1ade9cfbb2', '2026-11-04 11:49:53', NULL),
(68, 70, 3, '0db5968f12c8163a9c72c7ae86d1d766c0e14bb88383a3db091a7654e173f95c', '2026-11-04 12:32:26', NULL),
(69, 78, 3, 'd74c571fb63a063f41dd2e192a4c1dad2fd096196631707e298c6330a8701b96', '2026-11-04 12:46:13', '2026-11-04 13:47:15'),
(70, 78, 3, '1bf91f4ce1a79633ffb75a9935a588684d3b3809fe424efa15361d21020fccf3', '2026-11-04 12:56:36', NULL),
(71, 77, 3, '6b53045295520e4d97ec93296e16f0bfaf74da3f9fedf1dc9b3e825e19212f37', '2026-11-04 13:44:05', NULL),
(72, 70, 3, '1a6b658fa42f78ad1b3dccacd8d3550487f123e110ca609adb02000cf71bb21e', '2026-11-04 13:48:10', '2026-11-04 13:56:16'),
(73, 78, 3, 'b5e960f1582e6c92569d75a0d97dbf53bac0ab6510cb7f3ca1ec9612d826127e', '2026-11-04 13:56:19', NULL),
(74, 75, 3, 'e2cf2c2ff2a5a3633f4d7fbba4bfb61cb5201472740afb20493b279573329b6a', '2026-11-04 14:59:02', NULL),
(75, 77, 3, '9027669f9877739598cfbc340d30edeefdfecde318c478cba4c3dbc6523c3a6c', '2026-11-04 17:02:59', NULL),
(76, 77, 3, '3183ad94d6a5afd6759d408818cbc6948ecea02d89291d1b1a259c5bfb86fae9', '2026-11-04 17:38:56', NULL),
(77, 70, 3, '7917846dd71da3a08addba3e50fb6841f254de01bc03b840980ef2a9129b1efe', '2026-11-04 18:13:32', NULL),
(78, 70, 3, '25aecabfc760702c5d356923b153b6960b5126e3d7c5926783be938113b113b6', '2026-11-05 09:30:29', '2026-11-05 15:42:31'),
(79, 77, 3, 'd7df33f9c79a088d1da85199c129be677c77aad0a42de02eb684f3779698c20a', '2026-11-05 14:12:04', NULL),
(80, 74, 3, 'e0aeb6d5c5bb0eb0dc6aadb1245693ee2b9bdee664b59858d1d35c19ae37b09b', '2026-11-05 14:12:11', NULL),
(81, 75, 3, '4a6b50654dd174e37a5f711b1ad02f9758ad35c44b7be0492a5a506706207445', '2026-11-05 14:16:48', '2026-11-06 09:46:29'),
(82, 74, 3, '7047548c25ef66099961ac71d6a001a1c6d1458cc32ce6f137d81b973a6ba835', '2026-11-05 14:24:01', NULL),
(83, 77, 3, 'fa150a31af349b361eafdf243f906c9208dfed163bd14f9381c78f42b3a85ae2', '2026-11-05 15:30:31', NULL),
(84, 70, 3, 'ace46993018ec907f3f9d1e32f4783aa74ef40882d1cccf6efa0f33a55f8ca3e', '2026-11-05 15:42:38', NULL),
(85, 69, 3, '6ab81b541ce645c530ed0e7dec0b2f78d809e71c37e219b8846fa3ec6091b551', '2026-11-05 17:19:53', NULL),
(86, 77, 3, 'c42903ac744a19af85d30866f8222f521291f06961ad5208a53feb4cc2ee6bdb', '2026-11-05 18:34:22', NULL),
(87, 70, 3, 'f554496e8f8447f588ac202d3443654d6285cd3cd0da1f7aa0cae96d63d70b29', '2026-11-05 20:26:17', NULL),
(88, 70, 3, '574f4811fe210fc8501a7804fd1876fcb7252e246e6aa553a1cfd7b9bd305439', '2026-11-06 09:32:06', NULL),
(89, 74, 3, '746cc98ad4e27506f32008b9e99783dd1166a1ec309424ff34e46388c1f9bb3b', '2026-11-06 09:36:34', NULL),
(90, 75, 3, 'fec5bdd29ee41da6b1fe3cd653c38a203543a15df303535a191919198e4ec282', '2026-11-06 09:46:29', '2026-11-09 09:54:11'),
(91, 69, 3, '1726d95bbc301e34f55de3e2e1bee9f502318855272c446701162d7193d4a693', '2026-11-06 10:48:40', NULL),
(92, 71, 3, '8aef8619cff9a53347c1bac768eb0233f21288274cec2621e1a52ef62a201efb', '2026-11-06 14:03:39', NULL),
(93, 77, 3, 'bf56a561a70e0d2c309b3af58d1b19a1aba90d3580e4cb2a2319147086b410c6', '2026-11-06 14:14:41', NULL),
(94, 77, 3, 'be55852eadf534cb641606739147e4e0c9ee50af019510baa793b18c3575dda8', '2026-11-06 14:38:05', NULL),
(95, 71, 3, '95bb4610e26acac95c00a744251a23f05065ffc57a3a4fc5a3c7d9bcc81a5b0e', '2026-11-06 15:23:07', NULL),
(96, 77, 3, '6d2189fc2ae80435b8ae106ec5e7adad97a785e24cf2957aaa44385ab9241351', '2026-11-06 15:46:46', NULL),
(97, 74, 3, 'f6aab3ab81a1ea0f6791e7f83b6d11acc2fe36d473fea00b13b96a726fd5868a', '2026-11-09 09:51:27', NULL),
(98, 70, 3, '61b6e4c39d965a5f92f2674a0ef9b9d70b2e1dd45e41525a244e5c2dd61dcf8c', '2026-11-09 09:51:41', NULL),
(99, 75, 3, '6bcc199708ed0c4f8083df8656d536012c29ad31f41fb5d71d92dfdf7ff8e410', '2026-11-09 09:54:11', NULL),
(100, 75, 3, '7301c77e751e288c41b175641a20c00c77925c3e4b9ecfdb9b259acc17fe4f70', '2026-11-09 10:29:23', NULL),
(101, 76, 3, '051eb5438a651d3d633e46e60f62d677ee4c82d3bf27118103ae32030ba2e07e', '2026-11-09 10:32:46', '2026-11-09 15:43:14'),
(102, 70, 3, '3babd0ced9697810b05b54ce49c26a339c0ca43a595bdd89866dbd1a7bc6275d', '2026-11-09 10:49:45', NULL),
(103, 71, 3, '1a199482428b6df507ea098cc38bf6bc4b027c8054f46c47af8de91ec6604d03', '2026-11-09 11:02:28', '2026-11-09 16:34:51'),
(104, 77, 3, '43517aaf323391e6d1e3998e766c317b718fe6b1d000fafab0fceb1063de2ddc', '2026-11-09 12:26:03', NULL),
(105, 77, 3, '67b886b4e6d7623e16510b3213bf919dbaf169c57dbe7d7bd437ac5a4f59ee33', '2026-11-09 12:28:39', NULL),
(106, 69, 3, 'e19c1683faf3d21e4cb769e2d3ad2d5be7caf492a9516e152cdc51c6a933e113', '2026-11-09 13:31:25', NULL),
(107, 74, 3, 'a9149d163d42f93e6593a5d872e6be2df214124256599446ff53c556e511d3c5', '2026-11-09 13:45:17', NULL),
(108, 77, 3, '5836b79fc4c9b84cf05d4977b6ea83e70c622664b4b74d7c4394c60f8cc5c024', '2026-11-09 13:54:18', NULL),
(109, 77, 3, '1e76f7e9b050363e7f6b082675f3d768b84b7dc0261dd6a46d2e5f1fa0473ab2', '2026-11-09 14:27:19', '2026-11-09 15:08:50'),
(110, 78, 3, 'e74876575bac259d9cbc3ba49a91fb0df32257cb6ac0847d2902da91f0028285', '2026-11-09 14:39:26', '2026-11-09 14:43:22'),
(111, 78, 3, '027d62329c873917b00923b36686895cae6fc9cdbfb1f9721f8bb51a41f76b8b', '2026-11-09 14:43:27', '2026-11-09 15:02:49'),
(112, 80, 3, '1be63fa491b59e1f136a51fe0bb16d9808b06f5639ad1dd47079e1b0216b9af6', '2026-11-09 15:03:11', '2026-11-09 15:05:03'),
(113, 78, 3, '3a6639db6eeecc8fe2ce52fd7e972d0694844894d58798d8091655011df5b624', '2026-11-09 15:05:10', '2026-11-09 16:56:45'),
(114, 77, 3, 'ba7e579d91b68c0bff7ef55a0d908453647d4a6f1c379e18a0126c02364337ae', '2026-11-09 15:08:59', NULL),
(115, 77, 3, 'f5c2e6bfa92f02d1090c5f91ba47f0e38c8ebbe2fcc8d1c874d38e639061c5f7', '2026-11-09 15:28:02', NULL),
(116, 70, 3, 'f0f31c3faf7b6cfab71f50de19a87d08a2b108fbbc8939d505e616cba2bb30e6', '2026-11-09 16:15:30', NULL),
(117, 71, 3, '18db16087b277f2fbbdcc1fcd62fa8cbd88f1262590614c4c82b552f27ebd402', '2026-11-09 16:34:51', NULL),
(118, 78, 3, 'e97abcf2cd75af0ebd05d656648edf0d1f6869d5bdd7e391cff028d78eda1366', '2026-11-09 16:56:51', '2026-11-09 17:07:41'),
(119, 77, 3, '3de04afdafa7e7f4348dd9e1c42315080f7545fc9578ccda988e74fbfda2acc3', '2026-11-09 17:07:45', '2026-11-09 17:08:51'),
(120, 77, 3, 'bde25f2020b99d9c2bdaa2c58153c2269fb8d9d6ebebc05d66538a0450062ac6', '2026-11-09 17:14:34', NULL),
(121, 76, 3, 'fbbd0408b99794b4add377df025faa1d8eb373c42a6a623481d8ab63ff37cdba', '2026-11-10 09:30:45', '2026-11-10 16:30:20'),
(122, 70, 3, '62df6c2922fcf607caaa46f775ab0e116efe1809ae5e40fca240edcffe04b6ad', '2026-11-10 09:30:58', NULL),
(123, 74, 3, '8a1d96c99ea3265c5a37da8c2a5a84416948f9cb5d10ffc0e478b50810eec140', '2026-11-10 10:02:35', NULL),
(124, 75, 3, 'f8f8129014dc7f00eba6ccac7f0408b4736a02a21f76db222ceb7e49f30b0074', '2026-11-10 10:22:36', NULL),
(125, 69, 3, '21c892cc4a64b9d77e3cc7c525f72cf3f1cc3b6fb0949ec06211a17a1561273d', '2026-11-10 11:13:54', NULL),
(126, 77, 3, '2b4e040c10215064da8b7625ab0b3e8005ac092738215caa94adfd9fc09f4c59', '2026-11-10 11:23:47', NULL),
(127, 71, 3, '4dcceab5e5de66884e8383df0ea148e9bb088ea93612833c331c16827c6dfd0f', '2026-11-10 11:47:32', NULL),
(128, 78, 3, '1cb04cb16253c928b3d695327ea7a0bf48f06fa37e5801e3e1a3000572c80435', '2026-11-10 14:00:49', NULL),
(129, 77, 3, '2a5ecffbd40dc2654389be3cbc1f2d11f22dd717467c17f215bd5eda55010dad', '2026-11-10 15:00:27', NULL),
(130, 78, 3, 'bab884f1e742c832349a602f4b1da81024820605da89c98f4814d219271c246e', '2026-11-10 15:01:16', '2026-11-10 15:24:44'),
(131, 77, 3, '9764bea3acc99278b07949ffa2314631145732c37c2328b005c417ed3a56be7e', '2026-11-10 15:24:47', '2026-11-10 15:34:32'),
(132, 78, 3, 'f1baeb49a44144d7c313eb21492ddce47c567291c477139450fcd315fbad96c0', '2026-11-10 15:34:46', '2026-11-10 15:38:01'),
(133, 81, 3, '887d13143404146fb8ae988e442d81c372ffe1fbea0259f237f33fa177afb1e8', '2026-11-10 15:38:05', NULL),
(134, 69, 3, '58521241ebaf4bb3c958aa86eb2d20bc3fcc486b5a2233f578b5d0a23cf6aa56', '2026-11-10 15:40:27', NULL),
(135, 77, 3, '673513a6317056f6a965c2748bf46c4600b77b957e65bc49eda91ed4c08f8cae', '2026-11-10 16:16:34', NULL),
(136, 74, 3, 'acdd941a67c836ca0673536158cd7b332b739c70e49c111ec60e82582fed3af8', '2026-11-10 17:56:58', NULL),
(137, 70, 3, 'b56d9f2e08af6c7457efe2fce5e4c41a2e1ed77d90d28eb3ec4d0dd77d93b2c6', '2026-11-10 19:27:51', '2026-11-10 19:30:53'),
(138, 77, 3, '398f3ad837c8ba7fb26197d0015ee18bc2a60c9c60d5b5b4bcbbd3049c970c7d', '2026-11-10 19:31:01', '2026-11-10 19:31:44'),
(139, 70, 3, '6eac8ac01a1908fb4faebe31957c6b5c3ff731f770b0abc476fb2f7a5a572ec2', '2026-11-10 19:32:01', '2026-11-10 19:32:13'),
(140, 70, 3, '0ee9663ba2d95cc4adaeec05278eee2771d1328f9846e25fe95a56e3062b7157', '2026-11-10 19:32:55', '2026-11-11 09:39:49'),
(141, 70, 3, '4f59f2bc0e92c95ed0c4505a376b75163d5d273038da23827b20250a139edcd9', '2026-11-11 09:39:49', NULL),
(142, 76, 3, 'a5aeb42af8be63221befa1fa6ab31ff788512b6b8e09576f7ae13e033ff517ca', '2026-11-11 09:45:38', NULL),
(143, 74, 3, '610e7f0ebe723bded7c2794f6a7ae422e98b9d3ea825dd153cd9aeca3131c4bf', '2026-11-11 09:56:08', NULL),
(144, 78, 3, 'b77a2d74cfad7f521f956c9870b38385545cb4648388a0f3ac315daa2605d2e1', '2026-11-11 09:58:02', NULL),
(145, 77, 3, 'aa2aceb0561966c98626d15727eaab0c2f360be688730fc44bf72e0c46d2929e', '2026-11-11 11:07:35', NULL),
(146, 76, 3, '9f81a5c276fa68788784eb44bc565ac324ff2df5a165c733b40743ffd47b2e64', '2026-11-11 11:10:22', NULL),
(147, 70, 3, '749bfa7a34fc3137f817c3e979c7eceab912552f0cd5a9710f09df6b85006729', '2026-11-11 11:42:06', NULL),
(148, 70, 3, '5b527b9116051384e45b33d0e975d88f6e7533fe1dd2b022bb61251043011c7a', '2026-11-11 11:52:30', NULL),
(149, 71, 3, 'b0e379d0d7c6484c2f405a191984e3c75b44828fce5a709ccbc6dd983f798a62', '2026-11-11 12:04:43', NULL),
(150, 74, 3, 'b6cb95b91589a87853626e5f8ee065bf1fa8f79514b96a11998fc5c46643fa35', '2026-11-11 12:05:42', NULL),
(151, 74, 3, '91e3e528b3bd0b994bebb32f7dccf983e35032076a4f9487438efe142d99f953', '2026-11-11 12:05:46', '2026-11-11 12:05:49'),
(152, 74, 3, '2d8f08d029db4abad5ca7411fb44b0ab47c5c61cdd6e9b2176715429f926eaec', '2026-11-11 12:05:49', '2026-11-11 12:05:57'),
(153, 74, 3, '7032ef652612c61a060f4eb14265a9d34cc7e971e446806b4d17b9a2ae69b2b4', '2026-11-11 12:05:57', NULL),
(154, 74, 3, 'bdf8c5ba53eb668dad939bc8ac8bce7749335550773d56ec934134e6b659d75d', '2026-11-11 12:07:58', NULL),
(155, 78, 3, 'da39e4dd1ab66168c2dd6bd3af83bc1f3e8f82364d0b696d879bf653185c8f80', '2026-11-11 12:08:32', '2026-11-11 12:12:56'),
(156, 70, 3, '4995efc6efea7d800b471ad93bea2c8a45e6e64c17b2afb0c605adb319fb54ff', '2026-11-11 12:14:03', NULL),
(157, 75, 3, '16519e91ef579368235879d5cbdde4493b1a6b1db9db7384a1bb855e0f9345e5', '2026-11-11 12:22:20', NULL),
(158, 76, 3, '4fa8ca83fbe91182a32db9495cc7d473262957a8eb713d2e0ea28539e12212fe', '2026-11-11 13:13:22', NULL),
(159, 70, 3, 'f4e9a90ad9e9dc671b2585315924a9a508ef548373eae2b94e2a0058276e0321', '2026-11-11 13:51:37', NULL),
(160, 77, 3, '1a3536facd27581220f47b61d111df626a9d0ab465da83c117d16df50b3a6390', '2026-11-11 13:58:56', NULL),
(161, 74, 3, '039abda3f773d993c2b150674b0cc11fc7955c03c1b0930c734086516785a0cf', '2026-11-11 14:08:30', NULL),
(162, 76, 3, '9d495a24a591575329156c12d25131f6086bc1d53dfbb9db6906decddd853ceb', '2026-11-11 14:10:06', NULL),
(163, 71, 3, 'e48f55e5a1adad812e32c1d2dbafa40a35f1a64bc2b54fe6149dc0ddc9641d7d', '2026-11-11 14:20:45', NULL),
(164, 75, 3, '9906fbd30e9e34594b2e0c5f4537e3323712a0ce69898e76d7ccb6e35d7e5573', '2026-11-11 15:30:22', NULL),
(165, 77, 3, '57146bc529380c926fb94e5b4ef062c858b172f52b1e38584f4f6bda6eccce31', '2026-11-11 15:33:52', NULL),
(166, 77, 3, '028c81e674ec4e69033d5c8bcd1ee9595d4d1fff5caebaff85219bd11fcfbf86', '2026-11-11 17:15:59', NULL),
(167, 70, 3, '41abc6d78978ce08bc6ba4a32d7255b5e7007a1eb676dcc904da7d8cc0d17bbc', '2026-11-12 14:26:34', NULL),
(168, 74, 3, '5d085f40d1262845081f3f6084c2397efb428b08734b2e8b522224fbb366bc76', '2026-11-12 14:59:11', NULL),
(169, 77, 3, 'de0285f26ec1f1a729f3d6f153c78a88d98acf053e1e7211ec61c53b9842a1d6', '2026-11-12 15:10:42', NULL),
(170, 69, 3, '82bade70b9c4d38fd7e07d20ff9f44da81b428d84776e14579275cb1083729cc', '2026-11-12 16:22:47', NULL),
(171, 77, 3, '11b6db7aabd8049610bf285f3f955c5eeddd25896aca20fe7dbcbfa32eef2396', '2026-11-12 16:33:15', NULL),
(172, 77, 3, '5677d037b9ee9a4884a6b0cc942e51da5a4cf459a848bc8c0e8b976cb2a73d8c', '2026-11-12 16:48:24', NULL),
(173, 70, 3, '4037fa99e994db1e68e152da2031ced53e5696a667ba25c8176021cd74e9106f', '2026-11-12 17:56:33', NULL),
(174, 70, 3, '8a3123e8e1da3aad7e97341c3fdc69748d9713c532f87ec6045554fcf929a578', '2026-11-12 18:11:44', NULL),
(175, 69, 3, '00c1a7f9d18b99810af57deaad932b2f6f13d5c3e024edc78431b9eb01cea421', '2026-11-12 18:17:21', NULL),
(176, 70, 3, '712fb276d7faae237af015c9bb16e79b7a6a75ab4b543f4ced56e83a66e07d97', '2026-11-12 21:16:05', NULL),
(177, 70, 3, 'd58b9b20065dd7e7c04af5fd029eae2fd0526923a823306800feae360115fb85', '2026-11-13 10:32:28', NULL),
(178, 74, 3, '475ce8dde73c9a68908e20ccdb1d1f280d3aa333e065bc9af126b9e8c8378188', '2026-11-13 10:35:14', NULL),
(179, 76, 3, '6f8d7e7c5232842323cbb037262e509d0acb2fede4544534966d3ecf864697d9', '2026-11-13 10:35:17', NULL),
(180, 75, 3, 'c3445a65f0dcca641c4b83a161764ffe2cfcdc5506a044cc4a4165e0b15a1ee7', '2026-11-13 10:35:34', NULL),
(181, 71, 3, '1a2f8dd928edb97c2b9f2fa9d7cba5d06d254ef2cde17ad45f686fe305be8611', '2026-11-13 11:26:36', NULL),
(182, 71, 3, 'f12f559ae734b9e4e415ca959705079d4ac841ec44849dddd24758599772cffc', '2026-11-13 11:26:41', NULL),
(183, 69, 3, 'd030462a31b9309ee5e0dbeb8696e9b4eab791a8ac2d66dfe63a74f407ad8d9a', '2026-11-13 12:32:31', NULL),
(184, 77, 3, '55f83d08246ea88143e3ce6e0928bff2761d7d28fed37a94026461c76515273e', '2026-11-13 12:39:25', NULL),
(185, 76, 3, '5cb83228ae3414e386cb2df8a3ac74a5c3fe3a2992662f035782889841a9da9f', '2026-11-13 13:55:30', '2026-11-13 16:01:19'),
(186, 77, 3, 'f12b06c39c0fd78936f15efef6df912686fc981a135c31f2cb3d5d44a4b91d6c', '2026-11-13 14:55:55', NULL),
(187, 70, 3, 'b505d9ff2e64947639c1479e75ccf1748ae92bfbf1bf4759ef9d6b3f5cc6b2ac', '2026-11-14 14:55:04', NULL),
(188, 70, 3, 'dc10647269c05b67881bcfcee5f4e7efeee4d2ac881083d583bab53333200d46', '2026-11-14 17:34:43', '2026-11-14 17:42:29'),
(189, 81, 4, '5d3d9ed14e6f0ee791e2d1d8f60687a60665c2c1375c1d68f654a38757d1d212', '2026-11-14 17:43:07', '2026-11-14 17:43:26'),
(190, 81, 4, '53e0e4dd7a5cc680f291f18ba8d8a2fd93247659c68d266e3d6ac00a68c6fe7c', '2026-11-14 17:54:48', '2026-11-14 17:57:28'),
(191, 81, 4, '6456f81151fa6d692f593ef437356cc62be4c89b1ef2fcb6954815745de26aee', '2026-11-14 17:57:46', '2026-11-14 17:58:32'),
(192, 81, 4, 'b1dea8257f122262520fce978aed17619a8415a08406b1df99c4b3958d92e2fa', '2026-11-14 17:59:51', '2026-11-14 18:00:51'),
(193, 81, 4, '334a1bc19c70b907756409d5f1ae681b47cd14ea4f060d414eccd650e38defba', '2026-11-14 18:01:09', NULL),
(194, 82, 4, '39e66ba6e0f5fbf5ba61947fc7b7e555c4b21a7dda522d341d545db08b14ec64', '2026-11-14 18:02:57', '2026-11-14 18:29:10'),
(195, 81, 4, 'ff3d922e90a63c0ffd9fa0a46831239b2f01fa69050d4af1219f96b6c8fc4a7f', '2026-11-14 18:31:16', NULL),
(196, 82, 4, '260de424e3ea407f116a9deaf66476f91dad7f763dd590a73184226f430b13ee', '2026-11-14 18:33:04', '2026-11-14 18:37:08'),
(197, 84, 4, '93f368da9abeba5bd1b2a7a5789c7ca3853af013ffe7dd1cdaa855f09abf31bf', '2026-11-14 18:37:12', NULL),
(198, 77, 3, '81a87e52acf5c2e39d6817309d12ac69c3038c270714a8a875bca0fe9997af1d', '2026-11-16 09:59:37', NULL),
(199, 74, 3, 'c70138a454b4b0732271a5097ff196b513403c859d8d6d2ad60eb5b1b67a384d', '2026-11-16 09:59:59', NULL),
(200, 76, 3, 'ea8818a70c0dceb575e9c92d1bcc3d9633682f02353d4460a5b4aa769d643d3f', '2026-11-16 10:00:22', NULL),
(201, 70, 3, 'fdd9c9e8a2c652306110a62554b26757ce6ef5902632b759b0a0430681bbb04c', '2026-11-16 10:04:39', NULL),
(202, 76, 3, 'd0fbe5cafc05c8afb44f3a08a0ab550194f52d9626e78e8660b12845a7260088', '2026-11-16 11:04:43', NULL),
(203, 77, 3, '932b9951971f2c809f91b9d9fbc41c4a8c9ed8e861c694c6214f1fd2410495fc', '2026-11-16 11:13:29', NULL),
(204, 71, 3, 'a7112cb11de02cff4da7c8adbd2d285536a47397b24b3bc45f582239635b46b2', '2026-11-16 11:50:50', NULL),
(205, 75, 3, 'b4e0c4c764e1ec2e50415f434d8c067b59e4acf242c1fb3356f23d2c39e5f831', '2026-11-16 12:00:03', NULL),
(206, 69, 3, 'eb30579dd888aaf64739bea2e1badc2b5e1f8a9b90618f7b5600575f454742aa', '2026-11-16 14:39:05', NULL),
(207, 74, 3, 'fc364dbbb415bca1ef20ca7d569bd793f221c96e958500ed65ec79b94127b822', '2026-11-16 16:05:19', NULL),
(208, 77, 3, 'bed591453a5b7b17a0ff3a3713dfef44bdc0067a022bb705d9ffd1bb6bf3e938', '2026-11-16 17:26:48', NULL),
(209, 69, 3, 'c65d56756c8bffd98675ffd0d1b87bca268a2f56de8ac43126d66350f8111379', '2026-11-16 18:06:55', NULL),
(210, 70, 3, 'c5f74f9accc4a5e030d8992fec4850ca8e8bc492e34ac56c13bd9895eb9b2ce3', '2026-11-17 10:09:18', NULL),
(211, 74, 3, '7843cdf2c6cbf2c38b03c9a324fc02b1fb79864fe77234c0dca6dd28648ec5bf', '2026-11-17 10:11:52', NULL),
(212, 76, 3, '81cc0921f9636050fbddb367a4e6350069bc017e2c111e05f2372d0270c78911', '2026-11-17 10:12:11', NULL),
(213, 77, 3, 'b48c80bf567eee3821760b54bc9ad65b78d9f35db057d4b6d551e41b6c345811', '2026-11-17 10:12:34', NULL),
(214, 71, 3, '054f87ee1db0a165fa98e07447f253556a6a49c618b80e7e28c342a175fe3ea3', '2026-11-17 11:10:53', NULL),
(215, 77, 3, '48635bcf01bafc66c79513e089d7b5daee183ac7b7dc58e540ad4064aa9d0dc5', '2026-11-17 12:57:30', NULL),
(216, 69, 3, '6c131144d637a2943a418bf73b00b94f414b1b4a74c43580fa3c96826b84edd7', '2026-11-17 13:32:21', NULL),
(217, 71, 3, 'cd5b1c6a7b9007d0bc9a31c0240770436d4f20e784c2551c3806ce7a9be2f09a', '2026-11-17 14:31:24', NULL),
(218, 70, 3, '5e589a5b9f4a90ebc183ca3936e471b2bc1e9a93614cbc1fa0e0e99ffcf6bbdc', '2026-11-17 14:33:33', NULL),
(219, 76, 3, '6b82ada288184e5cdd5a0e788c17db8a3767fee1272f059ae8501af3f453d0ab', '2026-11-17 14:35:02', '2026-11-17 15:28:40'),
(220, 77, 3, '9f6841fa2e1e102c97b6ea80eb4f546b3d50ad30611835ae9d6c3d217bdfeccd', '2026-11-17 15:29:09', NULL),
(221, 76, 3, '3f01a94ac0ab91dd23a53492664fe1baf5ab2617673d5740c3cd7594afb5cd8c', '2026-11-17 15:32:37', '2026-11-17 15:33:33'),
(222, 77, 3, '6246831e67a5f230da4a79ef33ab76f83f5fe93670e82374105bdfdadb7c2b88', '2026-11-17 16:29:50', NULL),
(223, 77, 3, '78496909df84ce0bb6e9d62e5f6a7f7d11293d14b5bf8ed9c98da111d98c177d', '2026-11-17 17:47:56', NULL),
(224, 70, 3, 'ecb829fc4734743f3938effaa8e90c81e11ecea651590c8abf8b2d019da7c652', '2026-11-17 17:59:17', NULL),
(225, 71, 3, 'c9e62d72c5f126663e7909522fe4b773f9d24f4576f0e41e6af03f064b7f8c7f', '2026-11-17 18:09:47', NULL),
(226, 76, 3, 'c9feae294ddea7bea98805824444c004de379c43edaaa186803316d8b436f10e', '2026-11-18 09:34:34', NULL),
(227, 70, 3, 'ccaa231543f3a37d5bb6b9646b18e585c95c8a95dd95d350d06000993a69e153', '2026-11-18 09:34:54', NULL),
(228, 74, 3, '9d3f3d465cde1a7431a51c8acd955f3ac9f58d01b21dfab74b214f911ff34c2b', '2026-11-18 09:46:23', NULL),
(229, 75, 3, 'c05e01ca4f096c671ddfe78b0664eceef757c36569bf763a8b28a388aba92f4f', '2026-11-18 10:09:41', NULL),
(230, 77, 3, 'b515bad2b29b5a97a9c376929b648db97b65f13ff2dbace010e6ee38402b08aa', '2026-11-18 11:05:59', NULL),
(231, 71, 3, '83798e358df3bbcd6d2b52c861e8dd954bcc2ab42feebb11d2e33e27c9cdde59', '2026-11-18 11:37:02', NULL),
(232, 76, 3, '19fee4b47d9978a7e7ec645a661fd71d38465f433aeda09069eaec0ffe1c9ff4', '2026-11-18 12:56:33', NULL),
(233, 77, 3, '92b9297640c9f5462251e78731d5d32bb95496790b965442d05441e318897567', '2026-11-18 14:33:44', NULL),
(234, 76, 3, '154688bfae1eadc6800f2a7a7ae3d4592a3140afbeaa639388154629d221e568', '2026-11-18 14:51:44', '2026-11-18 15:30:58'),
(235, 77, 3, '40de477ea2422d858606403d5137224411b5821a903094b3ba8e55161d5a4224', '2026-11-18 16:07:33', NULL),
(236, 74, 3, '46ff2a8ade299a038d295401e6354c15004ba575cb190378717460b325151153', '2026-11-19 09:59:10', NULL),
(237, 77, 3, '3354d01194f5a47cbcd8e91e5961fa3ee92e01c5bb9c3f67738a7cf1b1515f75', '2026-11-19 10:02:53', NULL),
(238, 76, 3, '96e881a89e74b73357e9ff5fa6100bcdaf372786ae39c3bab2257c58b45a8ba4', '2026-11-19 10:03:40', NULL),
(239, 75, 3, 'da23ed37b4d84cf64874e430e9bc6244abe8532aa678c43fead7878662f32351', '2026-11-19 10:10:02', NULL),
(240, 69, 3, 'df60f68089723cf2a0adbbe382348e68b47433318e840c2aec12f69841ec4899', '2026-11-19 11:46:34', NULL),
(241, 76, 3, 'a09746fa4021014d8d629e2db2a97c49dc260aaca01138c6faf5f69526d431d2', '2026-11-19 14:00:19', '2026-11-19 15:29:37'),
(242, 77, 3, '1a7963357ab1cd51839434c0e318cd5fd31f3705ccd776b3f174a7aa8784cc4e', '2026-11-19 14:01:02', NULL),
(243, 71, 3, '7949274f1c5dd8f7ee2c9bd620c7ed8d96cabcf2c4a82bf4ba20c552a44ad153', '2026-11-19 15:04:40', NULL),
(244, 77, 3, '1d0c59810027fda6e6e62b41a478c1f19876024b9757f1d664388649baa71120', '2026-11-19 16:54:52', NULL),
(245, 77, 3, 'b44d142a645563e6328074fe4fd94cbf66c935df6029739c305c98e12a4fd75a', '2026-11-19 17:51:59', NULL),
(246, 74, 3, '2cb98cea134739f68ef30b275093f9d405d8c3a06f5efcf0f96d8c8e85bf75a9', '2026-11-19 18:04:58', NULL),
(247, 70, 3, '6406a3e0a89784723e44b5b1957d3fbd784eec50ff9646bef3f8145d695a0f45', '2026-11-20 09:54:00', NULL),
(248, 75, 3, 'a6b0ed47faf5a63605a3b7c63961a5f10ada9f8d1c80c72121a027d04a084550', '2026-11-20 09:55:55', NULL),
(249, 74, 3, '5e1ac2cd5e4bb6b44d12a5685cde7cc40cfc2a7b20ab9a7e7039836c7202b198', '2026-11-20 09:57:41', NULL),
(250, 77, 3, '823c6c80c71924fe091fd6d8da0edd08fb614b2191374971b947524eb4592d71', '2026-11-20 10:00:43', NULL),
(251, 71, 3, '0b45f522b0f8eb508e14bf2828bd563be96a4d74968e77e1aca064d44532fe04', '2026-11-20 10:38:51', NULL),
(252, 76, 3, 'b22da1965d895b0bc649f279192f837baefe1829c7c23f2ed47588265267bbc9', '2026-11-20 10:51:58', '2026-11-20 15:26:03'),
(253, 77, 3, 'b75772b3081cedc20d171bb80108180506ad91ddafdc61b7b3b86f4f840d7945', '2026-11-20 17:02:41', NULL),
(254, 70, 3, '332690ac4262238b8901a33030796c3b7b0488948375f90c86ac3804a54b05a1', '2026-11-23 09:58:42', NULL),
(255, 74, 3, '25f92095bb8b9410a19f2da9bb7afc7d0e4abf3c94567138b306e85c8348d552', '2026-11-23 10:04:50', NULL),
(256, 76, 3, 'af13ee6945a61a7001029d226450a73b749adbb17dca3b88ed3981e985aac844', '2026-11-23 10:35:30', '2026-11-23 15:22:05'),
(257, 71, 3, 'dc7a3d4116af26b8ef009c70e9bb7c403a3bf500982b37b5702fcded9e580658', '2026-11-23 11:21:21', NULL),
(258, 70, 3, 'be115fd99e8f62024a1f0d59069fe926577027d3e8f00ffde3b1075b60731045', '2026-11-23 11:46:55', NULL),
(259, 77, 3, '476cbfb200e6b342b5473eebf6b48cf447b566a0c1e16589a9d2c5407222f73c', '2026-11-23 12:35:23', NULL),
(260, 77, 3, '1530d97b6aacd60e7bd0214d6cc5a96a642024106b440d358c2f1ee872a2eb41', '2026-11-23 15:53:59', NULL),
(261, 70, 3, '8f71eacc7a619e713ac3638cb7cd136112ce209c7ebd4c5672295e4f62b553ea', '2026-11-24 09:43:00', NULL),
(262, 76, 3, '1070f756ee389fd36f48c53f1dcd402233771d6aa9060ace1c81aa59397188da', '2026-11-24 09:50:21', NULL),
(263, 74, 3, '79975748b6d15b776f998e742b8e14d40d93dab14e4cb5ec1f11477139b7b98f', '2026-11-24 09:52:32', NULL),
(264, 69, 3, 'e386a5886b64e1e1362e82678234e7ed8118911d08b39c3865ee22b1836e83c8', '2026-11-24 10:40:31', NULL),
(265, 77, 3, '9b68e47e82efe18fa1168372df889e729091a231ba2920cacfb62a96b35cd3ec', '2026-11-24 11:11:23', NULL),
(266, 74, 3, '6342a656de7914679474aa156d00d0ca631be41af791ad080b83ca1e621e4108', '2026-11-24 12:33:53', NULL),
(267, 76, 3, '81ea6ea231231d8ea9c7b55b49c81b7ca6b6f8b9bcdcee856b1fb28b53db9be8', '2026-11-24 14:07:13', '2026-11-24 14:49:58'),
(268, 74, 3, '6d33e842ea37d36b22dd739dfdbfe521f80ba57f6ae7a1e3437ba9dcebd92cff', '2026-11-24 14:17:39', NULL),
(269, 77, 3, 'd07f06710b400321800f85e475d4c4421b83bb55c47afa6c57dd20b82dc023b0', '2026-11-24 14:51:49', '2026-11-24 16:05:56'),
(270, 77, 3, '13e1000a1d10925bfabc6bc6401e4d8bf94f8a89739e5d559ff51d748b03d5cb', '2026-11-24 16:06:01', '2026-11-24 16:08:56'),
(271, 77, 3, 'c2984306fcf9d3a82f0e5da3d83fb9ba1f8ba45a278fd8d1630091377c596990', '2026-11-24 16:09:00', NULL),
(272, 85, 3, '42612ca9cacdbf4a5922bd07e8531564ea8cfa78312e78a63c6a58e6c33a8f62', '2026-11-24 16:11:32', NULL),
(273, 70, 3, '651f180995a1c9bc1bcd2da1fb6bac861907d8b8f682fc327eeb451c9a2f75b8', '2026-11-24 23:22:07', NULL),
(274, 78, 3, '1671911f3606dbcc55f42e3035beb5d579e747d8df099026f72e2e55d02421a9', '2026-11-24 23:23:54', NULL),
(275, 76, 3, '8860fc1ce72d0bd2f878fd810e81873c29038d8b95bede35c0e812450036a83c', '2026-11-25 10:01:34', '2026-11-25 15:33:12'),
(276, 74, 3, '4cbab6013f5d6bab7bde9a5a40c33000c5a0dda1fdfd45072afdf93c381c8ac4', '2026-11-25 10:01:48', NULL),
(277, 77, 3, 'e64aa9c97861c0e6d1e4e4f166a855b520ac7562ed3bee3a7eb9bb854d197602', '2026-11-25 10:31:47', NULL),
(278, 75, 3, '3b0a44651c99e4d8890b24dd82622b1da1f29d836a106ac4344e2d95944870ba', '2026-11-25 10:35:28', NULL),
(279, 69, 3, 'b9a0d3c6fe0d5c7afa424db2c2289746e1666d0fda03eda7ae16fbd9e3e2bd7b', '2026-11-25 10:59:48', NULL),
(280, 85, 3, 'e124789d34d63671192b2e38de5d9430f8cbf8791090d440ae328508955dc566', '2026-11-25 11:15:41', NULL),
(281, 71, 3, '2312853b8d590f14b6a48ccd562968bdcce807a6fda29e9cd24afa0eb8f078f4', '2026-11-25 11:47:03', NULL),
(282, 75, 3, '4107b03ee349d4cb420205c8674046ae5804900b979d763def1c47eaf69057e3', '2026-11-25 12:03:48', NULL),
(283, 75, 3, 'f61a9aa18636aa64335aa8969f553f6dc4d2d4e78aa97c36b1070821437c0725', '2026-11-25 14:43:13', NULL),
(284, 75, 3, '6cb3102ac22f9fa96eba38c650d5561cc5a016f3ca2f2522dc5fd0b0e7a9ff36', '2026-11-25 15:47:56', NULL),
(285, 70, 3, '3ddc8fe44a20ef1bb1c137d00cb8ac48f1ccfc0bcd81ea90de997ad80b9ef25f', '2026-11-26 14:09:15', NULL),
(286, 75, 3, '5f42c7612e898f53cc5ae8af2153838e56e47322b090c06b7fa39079d801401b', '2026-11-26 14:14:32', NULL),
(287, 71, 3, 'e3209e7d54de891aca0adc64c87143aa63b9393beb8c2a31039c1e23a31b7c4e', '2026-11-26 14:27:26', NULL),
(288, 74, 3, '66ccb97276fc5aab9ebaa46a7a50d6955face50a818c8883c8c13907054984ad', '2026-11-26 14:54:38', NULL),
(289, 74, 3, '8d8edf90c2b596482d22e3271dc1eed502b03f4650602de70538fb0775bb895d', '2026-11-26 16:36:35', NULL),
(290, 71, 3, '131ef630c31e7c71e3e2bfb0bfee1bd929d88a5127afc72b85e7755119511243', '2026-11-26 16:48:02', NULL),
(291, 69, 3, '2878ac08ec407828fbec2afa2efbd96d31583ff30c7a65f5f52dba2f6f09f95b', '2026-11-26 16:49:56', NULL),
(292, 77, 3, '4d5a20bb0bb06d1a72d2869d38ab02ae0dbd71990f383a05a683c59d34b65134', '2026-11-26 17:11:15', NULL),
(293, 71, 3, '20072ebf668d0c26882e2106b68287a2016b8fe3f79a30da0005c3b7c16777b4', '2026-11-26 17:55:53', NULL),
(294, 70, 3, '9335ff560d8979db08320a2ba82a382176c4df95d27f3a1cbf4403e559072c1a', '2026-11-27 16:36:19', NULL),
(295, 70, 3, '6ec3eaf6711c415b6804af7c0224ef6aec961f230be92200bf4b3dc09869068f', '2026-11-29 15:48:39', NULL),
(296, 76, 3, '97fd5107b1caef9d6d79bf855e09c99d979e4d8edf0aebee7c93db6badc9613f', '2026-11-30 09:52:29', NULL),
(297, 70, 3, 'e588f27777b62d18f627be253dcdfe33e80f058b776a6b61f5b509f7021c7d9a', '2026-11-30 09:52:44', NULL),
(298, 77, 3, '0284b4b7f2d7c48fdcceaebf8437af4116a5ae48367f2533f0a320d2e0dbe2f4', '2026-11-30 09:53:56', NULL),
(299, 85, 3, 'b53b38ea8d5aa8f2f45ab809310a6054e205e372576f7df5654b0297839da87e', '2026-11-30 09:54:48', NULL),
(300, 75, 3, 'fe0dbe4f2475be975e872500a12c41d483f25820fb290dd93054aa6c3e946c08', '2026-11-30 10:10:09', NULL),
(301, 71, 3, '42647bd2b0368385494ce51a79d5c8a6bfcc00385a5a439233e0b4ea53e3e632', '2026-11-30 10:45:21', NULL),
(302, 70, 3, '975da9753bc4a4d01387304ba9b23849abf52c3eae7beec171cdc34bbda0a694', '2026-11-30 11:04:48', NULL),
(303, 69, 3, 'ec4ff583d21008ec8e7d4870bc83a5b38772c9aafc04eb988b1a815ca1b3291e', '2026-11-30 12:35:23', NULL),
(304, 76, 3, 'af69393a62fca3456b28aea595dceaa7e06a2f0af38d1572c001b44fd6511e49', '2026-11-30 13:42:59', '2026-11-30 15:29:18'),
(305, 77, 3, '570b10ce4fdbf6f2ddd82cb0e9d04d242ecfe52ca8b2fbf91aeaedf7c496953b', '2026-11-30 14:34:06', NULL),
(306, 85, 3, 'd999c4f8f68da08f5508971fbd3c72955ab0d831c6b592e08046a00451655de7', '2026-11-30 15:06:51', NULL),
(307, 77, 3, 'ca38e9d28d0181b06fcfd2d36edc8e0a88c321e172828ce3d05b85f87c8c84c6', '2026-11-30 15:27:29', NULL),
(308, 75, 3, '0b15ef6e22202616519ec0e8b911879873a0a7eee00eba005217f20c3c44e988', '2026-11-30 15:40:46', NULL),
(309, 70, 3, '3baaa39ae146175163cc1dab7285bc05e0fdac06fea109f3d63dcc06b185ea16', '2026-11-30 16:40:35', NULL),
(310, 76, 3, '87c8869a812203c7d70df9e4e08a2532cc9da46c820ff523146d853cf5065648', '2026-12-01 10:09:00', NULL),
(311, 70, 3, '9a7091143281b2e68cb0a6884536f0af0df3584a3e52120e46c1201cbcba6c7a', '2026-12-01 10:19:47', NULL),
(312, 70, 3, 'c14076afc1e263b50a86937de315086389758ecdb6d79b7ec2cc8f4aacbab220', '2026-12-01 12:28:47', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `chat_messages`
--

CREATE TABLE `chat_messages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `organization_id` int(11) NOT NULL,
  `sender_id` int(11) NOT NULL,
  `recipient_id` int(11) NOT NULL,
  `message` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `read_at` datetime DEFAULT NULL,
  `attachment_name` varchar(255) DEFAULT NULL,
  `attachment_path` varchar(255) DEFAULT NULL,
  `attachment_mime` varchar(127) DEFAULT NULL,
  `attachment_size` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `chat_messages`
--

INSERT INTO `chat_messages` (`id`, `organization_id`, `sender_id`, `recipient_id`, `message`, `created_at`, `read_at`, `attachment_name`, `attachment_path`, `attachment_mime`, `attachment_size`) VALUES
(1, 3, 70, 69, 'Hello', '2026-11-02 12:14:23', '2026-11-02 12:19:53', NULL, NULL, NULL, NULL),
(2, 3, 70, 78, 'hello', '2026-11-02 12:14:38', '2026-11-02 12:14:46', NULL, NULL, NULL, NULL),
(3, 3, 69, 70, 'hey', '2026-11-02 12:19:56', '2026-11-02 12:20:21', NULL, NULL, NULL, NULL),
(4, 3, 77, 70, 'https://docs.google.com/document/d/14E1Di8_UL08QLOSiszkYjJgAYKbIceMtbVSPneeltZo/edit?tab=t.l3xza1jrjhxe\n\nNeed 3 Static Image Post for Facebook ads for Dental Implant and 2 Videos. \nNeed 3 Static Image Post for Facebook ads for Zirconium Crown and 2 Videos. \n\nThere is also an ad scripts for introductory video - need to work on these.', '2026-11-02 17:46:13', '2026-11-02 17:46:15', NULL, NULL, NULL, NULL),
(6, 3, 77, 70, 'Also, we need answers of these questions from Regal Dental Clinic Client : \nGeneric Questions for each service : \nWhat is the duration of the procedure?\nWhat is the pain level (low, mild, moderate, or high)?\nWhat is the recovery time?\nHow many visits are required?\nWhen can patients expect to see the results?', '2026-11-02 17:49:59', '2026-11-02 17:50:00', NULL, NULL, NULL, NULL),
(7, 3, 70, 71, 'https://docs.google.com/document/d/14E1Di8_UL08QLOSiszkYjJgAYKbIceMtbVSPneeltZo/edit?tab=t.l3xza1jrjhxe\n\nNeed 3 Static Image Post for Facebook ads for Dental Implant and 2 Videos. \nNeed 3 Static Image Post for Facebook ads for Zirconium Crown and 2 Videos. \n\nThere is also an ad scripts for introductory video - need to work on these.', '2026-11-02 17:51:31', '2026-11-02 17:52:18', NULL, NULL, NULL, NULL),
(8, 3, 70, 71, 'There is also an ad scripts for introductory video - need to work on these.\n11/2/2026, 5:46:13 PM\nAlso, we need answers of these questions from Regal Dental Clinic Client : \nGeneric Questions for each service : \nWhat is the duration of the procedure?\nWhat is the pain level (low, mild, moderate, or high)?\nWhat is the recovery time?\nHow many visits are required?\nWhen can patients expect to see the results?', '2026-11-02 17:51:44', '2026-11-02 17:52:18', NULL, NULL, NULL, NULL),
(11, 3, 70, 69, 'https://docs.google.com/document/d/14E1Di8_UL08QLOSiszkYjJgAYKbIceMtbVSPneeltZo/edit?tab=t.l3xza1jrjhxe\n\nNeed 3 Static Image Post for Facebook ads for Dental Implant and 2 Videos. \nNeed 3 Static Image Post for Facebook ads for Zirconium Crown and 2 Videos. \n\nThere is also an ad scripts for introductory video - need to work on these.', '2026-11-03 09:57:11', '2026-11-03 10:07:15', NULL, NULL, NULL, NULL),
(13, 3, 70, 69, 'Also, we need answers of these questions from Regal Dental Clinic Client : \nGeneric Questions for each service : \nWhat is the duration of the procedure?\nWhat is the pain level (low, mild, moderate, or high)?\nWhat is the recovery time?\nHow many visits are required?\nWhen can patients expect to see the results?', '2026-11-03 09:57:58', '2026-11-03 10:07:15', NULL, NULL, NULL, NULL),
(14, 3, 70, 71, 'Dental Posts Batch 2 (Posts 4 to 10)', '2026-11-03 15:53:19', '2026-11-11 13:02:09', NULL, NULL, NULL, NULL),
(15, 3, 69, 70, 'come here?', '2026-11-03 16:18:32', '2026-11-03 16:34:36', NULL, NULL, NULL, NULL),
(16, 3, 77, 69, 'https://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-03 18:15:32', '2026-11-04 11:38:21', NULL, NULL, NULL, NULL),
(18, 3, 77, 70, 'https://docs.google.com/document/d/14E1Di8_UL08QLOSiszkYjJgAYKbIceMtbVSPneeltZo/edit?tab=t.l3xza1jrjhxe\n\nNeed 3 Static Image Post for Facebook ads for Dental Implant and 2 Videos. \nNeed 3 Static Image Post for Facebook ads for Zirconium Crown and 2 Videos. \n\nThere is also an ad scripts for introductory video - need to work on these.\n11/2/2026, 5:46:13 PM\nAlso, we need answers of these questions from Regal Dental Clinic Client : \nGeneric Questions for each service : \nWhat is the duration of the procedure?\nWhat is the pain level (low, mild, moderate, or high)?\nWhat is the recovery time?\nHow many visits are required?\nWhen can patients expect to see the results?\n11/2/2026, 5:49:59 PM\nProject - Regal Dental Clinic : \nhttps://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\nFor Designs : \nCreate One design for Dental Implant in English and One in Urdu \nCreate One design for Zirconium Crown in English \n\nTotal 3 Posts. \n\nDeadline : Today \n\nFor Video : \nhttps://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\n\nCreate one video for Dental Implant and one video for Zirconium Crown. \nTotal - 2 Videos. \n\nDeadline - Tomorrow.', '2026-11-04 09:51:27', '2026-11-04 09:51:30', NULL, NULL, NULL, NULL),
(19, 3, 77, 70, 'Project - Regal Dental Clinic : \nhttps://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\nFor Designs : \nCreate One design for Dental Implant in English and One in Urdu \nCreate One design for Zirconium Crown in English \n\nTotal 3 Posts. \n\nDeadline : Today \n\nFor Video : \nhttps://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\n\nCreate one video for Dental Implant and one video for Zirconium Crown. \nTotal - 2 Videos. \n\nDeadline - Tomorrow.', '2026-11-04 09:53:16', '2026-11-04 09:53:18', NULL, NULL, NULL, NULL),
(20, 3, 69, 77, 'come here', '2026-11-04 11:38:28', '2026-11-04 11:50:37', NULL, NULL, NULL, NULL),
(21, 3, 77, 69, 'https://docs.google.com/spreadsheets/d/1E0-EVWgbWOsto8PtRQkAYQ6yVdiKKLKnXSdzRUs8WBM/edit?pli=1&gid=0#gid=0', '2026-11-04 11:50:55', '2026-11-04 11:51:19', NULL, NULL, NULL, NULL),
(22, 3, 69, 77, 'clestial one ad campaign', '2026-11-04 11:54:39', '2026-11-04 11:54:42', NULL, NULL, NULL, NULL),
(23, 3, 70, 78, 'Test', '2026-11-04 13:02:43', '2026-11-04 13:06:03', NULL, NULL, NULL, NULL),
(24, 3, 78, 70, 'helllo', '2026-11-04 13:06:08', '2026-11-04 13:06:09', NULL, NULL, NULL, NULL),
(25, 3, 78, 70, 'test', '2026-11-04 13:06:23', '2026-11-04 13:06:25', NULL, NULL, NULL, NULL),
(26, 3, 70, 78, 'test', '2026-11-04 13:06:40', '2026-11-04 13:06:43', NULL, NULL, NULL, NULL),
(31, 3, 70, 75, 'test', '2026-11-04 13:17:18', '2026-11-04 13:48:08', NULL, NULL, NULL, NULL),
(32, 3, 70, 78, 'test', '2026-11-04 13:17:39', '2026-11-04 13:17:41', NULL, NULL, NULL, NULL),
(33, 3, 70, 78, 'test', '2026-11-04 13:17:50', '2026-11-04 13:17:53', NULL, NULL, NULL, NULL),
(34, 3, 70, 77, 'Test', '2026-11-04 13:36:15', '2026-11-04 14:43:51', NULL, NULL, NULL, NULL),
(35, 3, 70, 78, 'test', '2026-11-04 13:42:56', '2026-11-04 13:46:43', NULL, NULL, NULL, NULL),
(36, 3, 70, 78, 'test', '2026-11-04 13:43:15', '2026-11-04 13:46:43', NULL, NULL, NULL, NULL),
(37, 3, 70, 78, 'hello', '2026-11-04 13:43:26', '2026-11-04 13:46:43', NULL, NULL, NULL, NULL),
(38, 3, 70, 78, 'hello', '2026-11-04 13:43:39', '2026-11-04 13:46:43', NULL, NULL, NULL, NULL),
(39, 3, 77, 75, 'Pain Level : \nLow \n\nRecovery time :  \nInitial recovery: 3–7 days.\n\nVisits Needed : \n3 - 5, depends on the patient condition : \n\nvisible results : \n3 - 6 weeks', '2026-11-04 13:44:15', '2026-11-04 13:47:41', NULL, NULL, NULL, NULL),
(40, 3, 70, 75, 'Test', '2026-11-04 13:46:17', '2026-11-04 13:48:08', NULL, NULL, NULL, NULL),
(41, 3, 70, 77, 'test', '2026-11-04 13:47:04', '2026-11-04 14:43:51', NULL, NULL, NULL, NULL),
(42, 3, 70, 77, 'test', '2026-11-04 13:48:17', '2026-11-04 14:43:51', NULL, NULL, NULL, NULL),
(43, 3, 78, 80, 'test', '2026-11-04 13:57:06', NULL, NULL, NULL, NULL, NULL),
(44, 3, 78, 80, 'Hello', '2026-11-04 13:57:30', NULL, NULL, NULL, NULL, NULL),
(45, 3, 78, 80, 'Test', '2026-11-04 13:58:12', NULL, NULL, NULL, NULL, NULL),
(46, 3, 70, 69, 'test', '2026-11-04 13:58:55', '2026-11-06 10:48:46', NULL, NULL, NULL, NULL),
(47, 3, 70, 69, 'test', '2026-11-04 13:59:06', '2026-11-06 10:48:46', NULL, NULL, NULL, NULL),
(48, 3, 77, 75, 'Whatsapp : (03459477068) Call :  031 00 00 68 89', '2026-11-04 14:47:30', '2026-11-04 14:59:08', NULL, NULL, NULL, NULL),
(49, 3, 78, 70, 'Test', '2026-11-04 14:52:55', '2026-11-04 15:20:17', NULL, NULL, NULL, NULL),
(50, 3, 70, 78, 'test', '2026-11-04 15:20:20', '2026-11-09 14:53:07', NULL, NULL, NULL, NULL),
(51, 3, 77, 70, 'Project - HM Aesthetics : \nhttps://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\n\nFor designs : \n1 design for CO2 Laser Treatment - English and Urdu (Both)\n1 Design for Instant Glow - English and Urdu (Both)\n\nDeadline - Tomorrow.', '2026-11-04 17:03:57', '2026-11-04 17:09:08', NULL, NULL, NULL, NULL),
(52, 3, 70, 77, 'ok', '2026-11-04 17:09:51', '2026-11-04 17:10:25', NULL, NULL, NULL, NULL),
(53, 3, 70, 77, 'https://drive.google.com/drive/folders/1qfBOng15eaJMelIK7cuJ1gFIZveRp7Oy', '2026-11-04 17:29:38', '2026-11-04 17:30:12', NULL, NULL, NULL, NULL),
(54, 3, 74, 77, 'https://drive.google.com/drive/folders/1qfBOng15eaJMelIK7cuJ1gFIZveRp7Oy', '2026-11-04 17:38:56', '2026-11-04 17:39:03', NULL, NULL, NULL, NULL),
(55, 3, 77, 69, 'Ads update on all accounts. \nRegal\'s Introductory video campaign is in draft.', '2026-11-04 17:59:57', '2026-11-05 18:41:11', NULL, NULL, NULL, NULL),
(56, 3, 77, 74, '0345 9477068', '2026-11-05 14:24:35', '2026-11-05 14:24:39', NULL, NULL, NULL, NULL),
(57, 3, 77, 69, 'Reports Updated : \nhttps://docs.google.com/spreadsheets/d/1E0-EVWgbWOsto8PtRQkAYQ6yVdiKKLKnXSdzRUs8WBM/edit?gid=2093769464#gid=2093769464', '2026-11-05 14:44:08', '2026-11-05 18:41:11', NULL, NULL, NULL, NULL),
(58, 3, 70, 74, 'Test', '2026-11-05 14:52:51', '2026-11-05 14:53:03', NULL, NULL, NULL, NULL),
(59, 3, 70, 77, 'Azure: https://docs.google.com/document/d/1B78hXFkTLbPN0EOfaNi0vg-kZvv9gD7PMZGzUdX0Hfk/edit?tab=t.0', '2026-11-05 15:03:40', '2026-11-05 18:36:39', NULL, NULL, NULL, NULL),
(60, 3, 70, 77, 'Skin Radiance: https://docs.google.com/document/d/19iC-d4SOfu685VcLuu2nGKBJcaRct4sMGuo_YqEIWVg/edit?tab=t.0', '2026-11-05 15:04:43', '2026-11-05 18:36:39', NULL, NULL, NULL, NULL),
(61, 3, 70, 75, 'ok Check all your paused tasks also', '2026-11-05 16:38:40', '2026-11-06 09:47:03', NULL, NULL, NULL, NULL),
(62, 3, 74, 70, 'https://docs.google.com/document/d/1Ff2rb8RA-Q47rHoUg_1G0sBQMOE0qzhO0fCt2oFEwJI/edit?tab=t.0', '2026-11-05 16:53:51', '2026-11-05 17:34:47', NULL, NULL, NULL, NULL),
(63, 3, 74, 77, 'https://drive.google.com/drive/folders/1feb7E-RtRUDNlESyK9pQsLr_KX5rdJbz', '2026-11-05 17:52:49', '2026-11-05 18:01:24', NULL, NULL, NULL, NULL),
(64, 3, 77, 70, 'Project : HM aesthetics : \n\nhttps://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\n\nFor Editor : \n2 Videos : \n1 for Co2 Laser Treatment. \n1 for Instant Glow', '2026-11-05 18:37:59', '2026-11-05 18:38:02', NULL, NULL, NULL, NULL),
(65, 3, 70, 74, 'https://www.instagram.com/nailtherapy_studio/?hl=en', '2026-11-06 09:45:33', '2026-11-06 09:46:14', NULL, NULL, NULL, NULL),
(66, 3, 70, 75, 'https://www.instagram.com/nailtherapy_studio/?hl=en', '2026-11-06 09:46:54', '2026-11-06 09:47:03', NULL, NULL, NULL, NULL),
(67, 3, 70, 78, 'Marketing123@123', '2026-11-06 10:37:07', '2026-11-09 14:53:07', NULL, NULL, NULL, NULL),
(68, 3, 70, 69, 'http://localhost/wordpress', '2026-11-06 10:47:15', '2026-11-06 10:48:46', NULL, NULL, NULL, NULL),
(69, 3, 70, 69, 'Marketing', '2026-11-06 10:47:37', '2026-11-06 10:48:46', NULL, NULL, NULL, NULL),
(70, 3, 70, 69, 'Marketing123@123', '2026-11-06 10:47:45', '2026-11-06 10:48:46', NULL, NULL, NULL, NULL),
(71, 3, 74, 70, 'https://docs.google.com/document/d/1bK7QkwqLMZhLz7mfnuZrOw5p3E-0C6mTxirFeg70P90/edit?tab=t.0', '2026-11-06 10:51:36', '2026-11-06 10:53:15', NULL, NULL, NULL, NULL),
(72, 3, 77, 75, 'ایکنی کے داغوں کو کہیں الوداع!', '2026-11-06 10:53:45', '2026-11-06 10:53:46', NULL, NULL, NULL, NULL),
(73, 3, 74, 70, 'https://www.instagram.com/falcontourandtravel?cplk=MXhwcGJhbmcwOXA4Yw%3D%3D', '2026-11-06 11:19:41', '2026-11-06 11:57:22', NULL, NULL, NULL, NULL),
(74, 3, 70, 69, 'https://hamzacrm.vercel.app/login', '2026-11-06 11:21:49', '2026-11-06 11:22:04', NULL, NULL, NULL, NULL),
(75, 3, 74, 77, 'https://drive.google.com/drive/folders/1j-5yQzJf-SwpHMEdZq7J38KdVklzXuam', '2026-11-06 12:19:48', '2026-11-06 12:20:53', NULL, NULL, NULL, NULL),
(76, 3, 75, 77, 'https://drive.google.com/drive/folders/1MUJLFUuuEIsskoZCs3OkO6bkX5Qkf2Tr?usp=drive_link', '2026-11-06 12:21:00', '2026-11-06 12:33:39', NULL, NULL, NULL, NULL),
(77, 3, 74, 77, 'https://drive.google.com/drive/folders/1j-5yQzJf-SwpHMEdZq7J38KdVklzXuam', '2026-11-06 12:44:02', '2026-11-06 12:44:28', NULL, NULL, NULL, NULL),
(78, 3, 70, 69, 'http://192.168.18.105/wordpress/', '2026-11-06 13:09:38', '2026-11-06 15:56:10', NULL, NULL, NULL, NULL),
(79, 3, 70, 69, 'https://anomoz-pro.com/projects/more/zohoCrm/home.php', '2026-11-06 14:00:06', '2026-11-06 15:56:10', NULL, NULL, NULL, NULL),
(80, 3, 77, 75, 'بے رونق جلد؟ اب چہرے پر لائیں فوری نکھار!', '2026-11-06 14:14:53', '2026-11-06 14:15:02', NULL, NULL, NULL, NULL),
(81, 3, 70, 69, 'https://anomoz-pro.com/projects/more/ryanerLeadSalesCrm/customers.php', '2026-11-06 14:38:35', '2026-11-06 15:56:10', NULL, NULL, NULL, NULL),
(82, 3, 69, 70, 'speach therapy behavior therapy \ndr details and video ad for azure phyzio theraphy\n\nDr days friday sat sunday timings \n3 pics of doctor\n\nDr mahnoor welcome post', '2026-11-06 15:56:12', '2026-11-06 15:56:14', NULL, NULL, NULL, NULL),
(83, 3, 69, 71, 'speach therapy behavior therapy \ndr details and video ad for azure phyzio theraphy\n\nDr days friday sat sunday timings \n3 pics of doctor\n\nDr mahnoor welcome post', '2026-11-06 15:56:19', '2026-11-26 16:48:10', NULL, NULL, NULL, NULL),
(84, 3, 70, 69, 'Dear Azure Team,\n\nWe require the following content for the Speech Therapy and Behavior Therapy services at Azure Physiotherapy:\n\n1. Doctor Details\n\n    Qualifications and specialties (Speech Therapy & Behavior Therapy)\n\n    Brief professional bio\n\n2. Consultation Days & Timings\n\n    Friday\n\n    Saturday\n\n    Sunday\n\n    (Please confirm exact timings for each day)\n\n3. Photos\n\n    3 professional photos of the doctor for use in posts and promotional material\n\n4. Welcome Post\n\n    A welcome post introducing the doctor to Azure Physiotherapy\'s audience\n\n5. Video Ad\n\n    A promotional video ad for Azure Physiotherapy featuring the Speech Therapy & Behavior Therapy services\n\nPlease share all the above at your earliest convenience so we can proceed with the content creation and scheduling.\n\nThank you,', '2026-11-06 16:02:43', '2026-11-06 16:02:59', NULL, NULL, NULL, NULL),
(85, 3, 69, 70, 'hiring ad job posts ap off ker dein', '2026-11-06 16:05:25', '2026-11-06 16:05:26', NULL, NULL, NULL, NULL),
(86, 3, 70, 69, 'ok sir', '2026-11-06 16:05:35', '2026-11-06 16:05:37', NULL, NULL, NULL, NULL),
(87, 3, 69, 70, 'mention doctor', '2026-11-06 16:05:50', '2026-11-06 16:05:51', NULL, NULL, NULL, NULL),
(88, 3, 77, 70, 'Project : Dr. Nabila \nhttps://drive.google.com/drive/folders/1uV4UN_cF2kon5ejC0IRUBXWyI84LxjFk?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\nFor Designer : \n1 Post in English \nDeadline Today.', '2026-11-06 16:07:43', '2026-11-06 16:10:34', NULL, NULL, NULL, NULL),
(89, 3, 69, 77, 'check new task', '2026-11-06 16:48:26', '2026-11-09 09:52:42', NULL, NULL, NULL, NULL),
(90, 3, 69, 70, 'laser hair removal design h ek naeem ko assign wo deisgn ap illyas se banwa lein easy h quick hojaye ga just text h is mein', '2026-11-06 16:49:21', '2026-11-06 16:49:32', NULL, NULL, NULL, NULL),
(91, 3, 70, 69, 'ok sir', '2026-11-06 16:49:42', '2026-11-06 16:49:46', NULL, NULL, NULL, NULL),
(92, 3, 74, 71, 'https://drive.google.com/drive/folders/1nh5CzO8EpHIi9N-iX15rd6v5gk1fX79a', '2026-11-06 17:46:35', NULL, NULL, NULL, NULL, NULL),
(93, 3, 70, 74, 'https://drive.google.com/drive/folders/10Zms7RmJEiCwzqBktDtGe3SYiLTy_Xe7?usp=drive_link', '2026-11-06 17:49:02', '2026-11-06 17:50:34', NULL, NULL, NULL, NULL),
(94, 3, 70, 71, 'https://drive.google.com/drive/folders/10Zms7RmJEiCwzqBktDtGe3SYiLTy_Xe7?usp=drive_link', '2026-11-06 17:49:37', '2026-11-11 13:02:09', NULL, NULL, NULL, NULL),
(95, 3, 74, 71, 'https://drive.google.com/drive/folders/1ikaGEisrbCe7SVjEVKs8iotV8WgM5hV2', '2026-11-06 18:11:22', NULL, NULL, NULL, NULL, NULL),
(96, 3, 77, 74, 'https://drive.google.com/drive/folders/1UMeVxsd0ebuwWU5abNyBptn0Um95utFO', '2026-11-09 09:56:24', '2026-11-09 09:56:36', NULL, NULL, NULL, NULL),
(97, 3, 77, 74, '1080 x 1350', '2026-11-09 09:57:48', '2026-11-09 09:57:48', NULL, NULL, NULL, NULL),
(98, 3, 74, 77, 'https://drive.google.com/drive/folders/1UMeVxsd0ebuwWU5abNyBptn0Um95utFO', '2026-11-09 10:09:41', '2026-11-09 10:09:49', NULL, NULL, NULL, NULL),
(99, 3, 70, 77, 'Test', '2026-11-09 10:11:03', '2026-11-09 10:15:09', NULL, NULL, NULL, NULL),
(100, 3, 70, 77, '', '2026-11-09 10:14:55', '2026-11-09 10:15:09', 'images.jpeg', 'cbe7f4e0e0449a430b8396b7fd5cc2b5f2135900a090b5c5.jpeg', 'image/jpeg', 43702),
(101, 3, 77, 70, '', '2026-11-09 10:15:52', '2026-11-09 10:15:54', 'Earring - Image 1.JPG', '1ade8fd0a4b23950d6d3390ba3b68adf452a33b2e0dd414d.jpg', 'image/jpeg', 83365),
(102, 3, 70, 77, '', '2026-11-09 10:24:33', '2026-11-09 10:24:49', 'images.jpeg', '7a92767733222e4c6a5cd8f0f98c501ce2ac10255549d0a4.jpeg', 'image/jpeg', 43702),
(103, 3, 70, 77, '', '2026-11-09 10:24:33', '2026-11-09 10:24:49', 'Earring - Image 1.JPG', 'b2598e39a946fbbc5199fd18cd4fbb1d3233d09347bbb3a2.jpg', 'image/jpeg', 83365),
(104, 3, 75, 77, '', '2026-11-09 11:39:22', '2026-11-09 14:27:24', 'design.jpg', '6ba12f890d67a621b18be455c4f980119fbcb6aca1bf781a.jpg', 'image/jpeg', 461176),
(105, 3, 77, 70, '', '2026-11-09 12:29:31', '2026-11-09 12:29:35', 'DSC01353.jpeg', '0e91ea8ac82782fe6d5d672289e56d1eeb97e95d8553a20f.jpeg', 'image/jpeg', 105930),
(106, 3, 77, 70, '', '2026-11-09 12:29:31', '2026-11-09 12:29:35', 'DSC01415.jpeg', 'd6df1f88c630075edcbfb1f4c9e3dc1696e84939c5fb56a1.jpeg', 'image/jpeg', 102836),
(107, 3, 69, 71, 'video jo direct post kerny h os mein bottom per number wagera azure k add ker dein footer \r\n\r\njo text arha wo hide hojaye ga', '2026-11-09 13:40:08', '2026-11-26 16:48:10', NULL, NULL, NULL, NULL),
(108, 3, 69, 71, 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77?usp=sharing\r\n\r\nnew data for skinradiance', '2026-11-09 13:41:41', '2026-11-26 16:48:10', NULL, NULL, NULL, NULL),
(109, 3, 69, 70, 'i added you in new workspace skin radiance', '2026-11-09 14:00:40', '2026-11-09 14:00:55', NULL, NULL, NULL, NULL),
(110, 3, 69, 70, 'sialkot clinic', '2026-11-09 14:00:44', '2026-11-09 14:00:55', NULL, NULL, NULL, NULL),
(111, 3, 69, 70, 'sialkot clinic onward ap aproval ap direct client se ly lein', '2026-11-09 14:00:57', '2026-11-09 14:00:58', NULL, NULL, NULL, NULL),
(112, 3, 70, 69, 'ok sir', '2026-11-09 14:00:58', '2026-11-09 14:01:02', NULL, NULL, NULL, NULL),
(113, 3, 69, 70, 'share content calender, designs videos once done for aproval', '2026-11-09 14:01:13', '2026-11-09 14:01:15', NULL, NULL, NULL, NULL),
(114, 3, 70, 69, 'ok sir', '2026-11-09 14:01:35', '2026-11-09 14:01:38', NULL, NULL, NULL, NULL),
(115, 3, 70, 71, 'https://docs.google.com/document/d/1CIK-6zh-73MPHTsL-klsIPbnoBorwPiEFG9ywSRJbsM/edit?tab=t.0', '2026-11-09 14:05:18', '2026-11-11 13:02:09', NULL, NULL, NULL, NULL),
(116, 3, 69, 70, 'come here?', '2026-11-09 14:23:47', '2026-11-09 14:23:50', NULL, NULL, NULL, NULL),
(117, 3, 69, 71, 'mam \r\nhm per carbon laser before after a', '2026-11-09 14:29:41', '2026-11-26 16:48:10', NULL, NULL, NULL, NULL),
(118, 3, 69, 71, 'and similar other services before after content post ker lein onward', '2026-11-09 14:29:52', '2026-11-26 16:48:10', NULL, NULL, NULL, NULL),
(119, 3, 69, 71, 'and also for i8 clinic before after content', '2026-11-09 14:29:59', '2026-11-26 16:48:10', NULL, NULL, NULL, NULL),
(120, 3, 77, 75, 'Change Image dimension\r\n1080 x 1350', '2026-11-09 14:34:36', '2026-11-09 14:37:53', '1.JPG', '525eb355c1a0b325ac7b1b7632b9318802085bdcea9749cc.jpg', 'image/jpeg', 132712),
(121, 3, 75, 77, '', '2026-11-09 14:38:15', '2026-11-09 14:38:50', 'design.jpg', '45df4402a352344ca8986b2a17b32ce2f3ed1b5ec1443edf.jpg', 'image/jpeg', 510662),
(122, 3, 75, 77, '', '2026-11-09 14:39:26', '2026-11-09 14:39:50', '1.JPG', 'cbe5547c6efd815f02b95c18ba78818996ec9a80cf50005f.jpg', 'image/jpeg', 807871),
(123, 3, 78, 70, 'test', '2026-11-09 14:53:09', '2026-11-09 15:28:07', NULL, NULL, NULL, NULL),
(124, 3, 75, 77, '', '2026-11-09 15:10:08', '2026-11-09 15:11:43', 'design.jpg', '75342e9ffe92884538ec5f3f70ef4845c24296cfd63c2f83.jpg', 'image/jpeg', 493598),
(125, 3, 75, 77, '', '2026-11-09 15:11:44', '2026-11-09 15:11:47', 'design 2.jpg', 'f10aab126bd665b2953f7238061b0fddccc40d13b8a41b29.jpg', 'image/jpeg', 507974),
(126, 3, 69, 77, '6000 price ko bold and big size mein clear mention ker dien', '2026-11-09 15:22:12', '2026-11-09 15:28:12', NULL, NULL, NULL, NULL),
(127, 3, 69, 77, 'rest all good', '2026-11-09 15:22:17', '2026-11-09 15:28:12', NULL, NULL, NULL, NULL),
(128, 3, 75, 77, '', '2026-11-09 15:25:20', '2026-11-09 15:28:31', 'design.jpg', 'c77b9f974d820bc7a15c0ef519123a44ee8292d38fac6a8b.jpg', 'image/jpeg', 496067),
(129, 3, 70, 78, 'test', '2026-11-09 15:28:14', NULL, NULL, NULL, NULL, NULL),
(130, 3, 77, 69, 'ok.', '2026-11-09 15:28:29', '2026-11-09 15:28:50', NULL, NULL, NULL, NULL),
(131, 3, 69, 77, 'dr nabila old campaigns off ker dein', '2026-11-09 16:00:01', '2026-11-09 16:44:26', NULL, NULL, NULL, NULL),
(132, 3, 69, 77, 'new publish', '2026-11-09 16:00:05', '2026-11-09 16:44:26', NULL, NULL, NULL, NULL),
(133, 3, 70, 78, 'Test', '2026-11-09 16:00:57', NULL, NULL, NULL, NULL, NULL),
(134, 3, 75, 71, '', '2026-11-09 16:05:13', '2026-11-09 16:25:21', 'Design 1.jpg', '2a0aef681af462dbe4c285081516eb454d54fb5369afbc23.jpg', 'image/jpeg', 649637),
(135, 3, 75, 71, '', '2026-11-09 16:05:13', '2026-11-09 16:25:21', 'Design 2.jpg', '6c95502a9a805c2b5e42b7fac4ff22d724e26e04fcc4e45f.jpg', 'image/jpeg', 531098),
(136, 3, 75, 71, '', '2026-11-09 16:05:13', '2026-11-09 16:25:21', 'Design 3.jpg', '076c2ef4e1485b64d1bd4c043fd5e5b2384e5fe31455abf4.jpg', 'image/jpeg', 174730),
(137, 3, 69, 74, 'come here', '2026-11-09 16:14:24', '2026-11-09 17:15:11', NULL, NULL, NULL, NULL),
(138, 3, 77, 69, 'ok.', '2026-11-09 16:44:42', '2026-11-09 16:44:57', NULL, NULL, NULL, NULL),
(139, 3, 74, 77, 'https://drive.google.com/drive/folders/1X41qCy9knyyK_0U0P3-9XAYQxi51DGDR', '2026-11-09 17:15:08', '2026-11-09 17:15:16', NULL, NULL, NULL, NULL),
(140, 3, 74, 77, 'CO₂ لیزر ٹریٹمنٹ – 30 سیکنڈ کی ویڈیو اسکرپٹ\r\nMeta Ads کے لیے تجویز کردہ\r\nسین 1 – ہُک (0–5 سیکنڈ)\r\nوائس اوور:\r\n\r\n\"کیا چہرے پر پرانے نشانات، گہرے داغ دھبے اور کھردری جلد آپ کی خوبصورتی متاثر کر رہے ہیں؟\"\r\nسین 2 – مسئلہ (5–10 سیکنڈ)\r\nوائس اوور:\r\n\r\n\"عام اسکن کیئر پروڈکٹس سے ان ضدی نشانات اور جلد کے مسائل سے چھٹکارا پانا ہمیشہ آسان نہیں ہوتا۔\"\r\nسین 3 – حل (10–18 سیکنڈ)\r\nوائس اوور:\r\n\r\n\"لیزر ٹریٹمنٹ ہے! یہ جدید ٹریٹمنٹ ایکنی کے نشانات کم کرنے، جلد کی ساخت CO₂ اب متعارف کروائی گئی جدید لیزر ٹیکنالوجی، جلد کی ساخت کو بہتر بنانے اور کولیجن کی پیداوار بڑھانے میں مدد دیتا ہے۔\"\r\nسین 4 – فوائد (18–24 سیکنڈ)\r\nوائس اوور:\r\n\r\n\"پائیں زیادہ ہموار، صاف اور تروتازہ نظر آنے والی جلد!\"\r\n\r\nاسکرین پر ٹیکسٹ:\r\n- کیل مہاسوں کے نشانات میں کمی\r\n- نرم و ملائم جلد\r\n- جلد کی ساخت میں بہتری\r\n- کولیجن کی پیداوار میں اضافہ\r\nسین 5 – کال ٹو ایکشن (24–30 سیکنڈ)\r\nوائس اوور:\r\n\r\n\"اپنی جلد کی خوبصورتی نکھارنے کا پہلا قدم اٹھائیں۔ آج ہی اپنا کنسلٹیشن سیشن بک کروائیں!\"\r\n\r\nاسکرین پر CTA:\r\n\r\n\"آج ہی اپنی اپائنٹمنٹ بک کروائیں!\"', '2026-11-10 10:06:18', '2026-11-10 10:06:56', NULL, NULL, NULL, NULL),
(141, 3, 77, 74, 'سین 1 – ہُک \r\n\r\nوائس اوور:\r\n\r\n\"کیا چہرے پر پرانے ایکنی اسکارز، ڈارک اسپاٹس اور اَن ایوِن اسکن ٹیکسچر آپ کے لیے پریشانی کا باعث ہیں؟\"\r\n\r\nسین 2 – مسئلہ \r\n\r\nوائس اوور:\r\n\r\n\"صرف کریمز اور عام اسکن کیئر پروڈکٹس سے جلد کے گہرے نشانات اور ٹیکسچر کے مسائل بہتر کرنا ہمیشہ ممکن نہیں ہوتا۔\"\r\n\r\n(10–18 سیکنڈ)\r\n\r\nوائس اوور:\r\n\r\n\"سی او ٹو لیزر ٹریٹمنٹ ایک جدید ٹیکنالوجی ہے جو ایکنی اسکارز کم کرنے، اسکن ٹیکسچر بہتر بنانے اور قدرتی کولیجن پروڈکشن کو بڑھانے میں مدد دیتی ہے۔\"\r\n\r\nسین 4 – فوائد \r\n\r\nوائس اوور:\r\n\r\n\"جس کے نتیجے میں جلد نرم، ہموار اور فریش نظر آنے لگتی ہے۔\"\r\n\r\nاسکرین پر ٹیکسٹ:\r\n\r\nایکنی اسکارز میں کمی\r\n\r\nنرم و ملائم جلد\r\n\r\nبہتر اور ہموار اسکن ٹیکسچر\r\n\r\nکولیجن پروڈکشن میں اضافہ\r\n\r\nسین 5 – کال ٹو ایکشن \r\n\r\nوائس اوور:\r\n\r\n\"اپنی جلد کو بہتر بنانے کے لیے صحیح قدم اٹھائیں۔ آج ہی سی او ٹو لیزر ٹریٹمنٹ کے لیے اپنی اپائنٹمنٹ بک کروائیں!\"\r\n\r\nاسکرین پر CTA:\r\n\r\n\"اپنی اپائنٹمنٹ ابھی بک کروائیں!\"', '2026-11-10 10:22:07', '2026-11-10 14:27:53', NULL, NULL, NULL, NULL),
(142, 3, 77, 70, '', '2026-11-10 11:22:15', '2026-11-10 11:22:38', 'Ad copies for Celestial.txt', '6a75bf9e9d9029b785d044d398092951107e0e1928f26c85.txt', 'text/plain', 3707),
(143, 3, 70, 77, '', '2026-11-10 11:22:51', '2026-11-10 11:22:54', 'Ad copies for Celestial.txt', '275b25b18f97f3f8d214e9f83695220b295801a42e5bdc7a.txt', 'text/plain', 3707),
(144, 3, 77, 70, 'https://drive.google.com/drive/folders/1MUJLFUuuEIsskoZCs3OkO6bkX5Qkf2Tr', '2026-11-10 12:51:14', '2026-11-10 12:51:33', NULL, NULL, NULL, NULL),
(145, 3, 70, 77, 'https://drive.google.com/drive/folders/1MUJLFUuuEIsskoZCs3OkO6bkX5Qkf2Tr', '2026-11-10 12:51:41', '2026-11-10 12:51:41', NULL, NULL, NULL, NULL),
(146, 3, 69, 70, 'https://docs.google.com/spreadsheets/d/1Ax9qTQa_r8rMLaxRl60-uGWo8jkNfJh2/edit?usp=sharing&ouid=107238045670180855282&rtpof=true&sd=true', '2026-11-10 13:04:14', '2026-11-10 13:04:49', NULL, NULL, NULL, NULL),
(147, 3, 69, 70, 'copy this sheet for naeem ilyas', '2026-11-10 13:04:28', '2026-11-10 13:04:49', NULL, NULL, NULL, NULL),
(148, 3, 69, 70, 'for attendence daily and task update once done.', '2026-11-10 13:04:41', '2026-11-10 13:04:49', NULL, NULL, NULL, NULL),
(149, 3, 70, 69, 'ok sir', '2026-11-10 13:05:08', '2026-11-10 13:05:11', NULL, NULL, NULL, NULL),
(150, 3, 77, 75, 'Promotes a Brighter Skin Appearance\r\nDeeply Hydrates and Nourishes Skin\r\nProvides Powerful Antioxidant Support\r\nHelps Detoxify and Revitalize Skin', '2026-11-10 13:08:30', '2026-11-10 14:02:36', NULL, NULL, NULL, NULL),
(151, 3, 70, 71, 'https://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz', '2026-11-10 13:50:59', '2026-11-11 13:02:09', NULL, NULL, NULL, NULL),
(152, 3, 70, 71, 'skin-radiance-clinic-sialkot', '2026-11-10 13:51:47', '2026-11-11 13:02:09', NULL, NULL, NULL, NULL),
(153, 3, 69, 70, 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77?usp=sharing', '2026-11-10 13:59:03', '2026-11-10 13:59:33', NULL, NULL, NULL, NULL),
(154, 3, 69, 70, 'here is link', '2026-11-10 13:59:07', '2026-11-10 13:59:33', NULL, NULL, NULL, NULL),
(155, 3, 69, 70, 'skin radiance', '2026-11-10 13:59:22', '2026-11-10 13:59:33', NULL, NULL, NULL, NULL),
(156, 3, 70, 69, 'ok sir', '2026-11-10 13:59:36', '2026-11-10 13:59:36', NULL, NULL, NULL, NULL),
(157, 3, 75, 77, '', '2026-11-10 14:06:14', '2026-11-10 14:06:27', 'Ivi drip.jpg', 'd0514110485b2eb29417d17f6fcd5b6ee42b920f4b2243a9.jpg', 'image/jpeg', 530487),
(158, 3, 75, 77, '', '2026-11-10 14:09:45', '2026-11-10 14:09:46', 'Ivi drip.jpg', '38b672321beff04b754236f0ce5a3129a0a10c8012dda12a.jpg', 'image/jpeg', 528935),
(159, 3, 75, 71, '', '2026-11-10 14:42:39', NULL, 'Ivi drip.jpg', '1e40bc0c70555ce86096e1c556e6f64a390b819c7c3746c1.jpg', 'image/jpeg', 539875),
(160, 3, 74, 77, 'https://drive.google.com/drive/folders/1O2x3gGg2ojHRirqIU7VEt1hf8LPbNVU5', '2026-11-10 15:43:51', '2026-11-10 15:46:21', NULL, NULL, NULL, NULL),
(161, 3, 77, 69, 'https://drive.google.com/drive/folders/1O2x3gGg2ojHRirqIU7VEt1hf8LPbNVU5', '2026-11-10 16:04:18', '2026-11-10 16:04:39', NULL, NULL, NULL, NULL),
(162, 3, 69, 70, 'gmb posts done ?', '2026-11-10 16:25:55', '2026-11-10 16:26:04', NULL, NULL, NULL, NULL),
(163, 3, 69, 70, 'all projects?', '2026-11-10 16:25:59', '2026-11-10 16:26:04', NULL, NULL, NULL, NULL),
(164, 3, 69, 70, 'dr nabila', '2026-11-10 16:26:03', '2026-11-10 16:26:04', NULL, NULL, NULL, NULL),
(165, 3, 70, 69, 'sir kuch py hui hn and kuch or post krha hn currently sunrise py krhn hn', '2026-11-10 16:26:31', '2026-11-10 16:26:33', NULL, NULL, NULL, NULL),
(166, 3, 69, 70, 'ok', '2026-11-10 16:26:39', '2026-11-10 16:26:39', NULL, NULL, NULL, NULL),
(167, 3, 69, 77, 'ye ad na live kerye ga', '2026-11-10 16:27:33', '2026-11-10 16:27:46', NULL, NULL, NULL, NULL),
(168, 3, 70, 71, 'sunrise ka instagram page ka link to share karin', '2026-11-10 16:28:39', '2026-11-11 13:02:09', NULL, NULL, NULL, NULL),
(169, 3, 69, 77, 'https://drive.google.com/file/d/10n3wvxBggfU4F5GSEpVlTmu838s9sgKn/view?usp=drivesdk', '2026-11-10 17:14:28', '2026-11-10 17:14:46', NULL, NULL, NULL, NULL),
(170, 3, 69, 77, 'For earrings tika', '2026-11-10 17:14:32', '2026-11-10 17:14:46', NULL, NULL, NULL, NULL),
(171, 3, 69, 77, 'https://drive.google.com/file/d/18xqUOcO8HVA3hKBm7RuyU5K5mDwCOj3l/view?usp=drivesdk', '2026-11-10 17:14:36', '2026-11-10 17:14:46', NULL, NULL, NULL, NULL),
(172, 3, 69, 77, 'Naimal khawar\r\nChoker video', '2026-11-10 17:14:41', '2026-11-10 17:14:46', NULL, NULL, NULL, NULL),
(173, 3, 69, 77, 'https://drive.google.com/file/d/1IrbJ9m6gYiQYxrG0GJXDE6kKlmBKaVAX/view?usp=drivesdk', '2026-11-10 17:14:47', '2026-11-10 17:14:51', NULL, NULL, NULL, NULL),
(174, 3, 69, 77, 'Zarnab \r\nearrings tika video', '2026-11-10 17:14:51', '2026-11-10 17:14:55', NULL, NULL, NULL, NULL),
(175, 3, 69, 77, 'All these are our new collabs', '2026-11-10 17:14:55', '2026-11-10 17:14:59', NULL, NULL, NULL, NULL),
(176, 3, 69, 77, 'https://drive.google.com/file/d/1bovJk8JRyLyAj8gCw8HKxR88RkFOdzPh/view?usp=drivesdk\r\n\r\n\r\nShehroona bride\r\nHyderabadi heritage', '2026-11-10 17:15:02', '2026-11-10 17:15:04', NULL, NULL, NULL, NULL),
(177, 3, 74, 77, 'https://drive.google.com/drive/folders/12pU8WoOHHkm4d1pN093-VOYAPP0HPlDx', '2026-11-11 11:05:42', '2026-11-11 11:08:20', NULL, NULL, NULL, NULL),
(178, 3, 74, 77, '', '2026-11-11 12:46:28', '2026-11-11 13:59:05', 'sIW69zK9dzmvVumzxU0S (1).xlsx', '2d84c1b552074717676bc1fd579f8ba47797ee66ac137c7f.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 507593),
(179, 3, 70, 71, '', '2026-11-11 13:01:35', '2026-11-11 13:02:09', 'TestScreenshot from 2026-11-11 13-01-10.png', '7f6fc13a9125e7835164eaab8102e309bbe904dbc6960f5c.png', 'image/png', 403060),
(180, 3, 74, 77, 'https://drive.google.com/drive/folders/1QmJ9B18kiUQj-zlM1dqoA79UmotIYfmX', '2026-11-11 13:10:47', '2026-11-11 13:59:05', NULL, NULL, NULL, NULL),
(181, 3, 70, 71, 'Make any design just make it for hiring female aesthetician and receptionist Task check krain', '2026-11-11 14:34:30', '2026-11-13 13:27:25', NULL, NULL, NULL, NULL),
(182, 3, 77, 76, 'https://drive.google.com/drive/folders/1fFkUh1CDOTCFoYaQK9D03CCBcaiWsbQc?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-11 15:34:04', '2026-11-11 15:39:17', NULL, NULL, NULL, NULL),
(183, 3, 77, 76, 'Change dimensions to 1080 x 1350\r\nRemove brand names in some pictures. \r\nImprove the quality\r\nMifra Oversized earring - is may picture ko thora zoom kr k baqi pictures k according kr den.', '2026-11-11 15:35:58', '2026-11-11 15:39:17', NULL, NULL, NULL, NULL),
(184, 3, 70, 75, 'Dusty Blue #829baf\r\nIvory #f3e8d7', '2026-11-11 16:46:38', '2026-11-11 16:58:07', NULL, NULL, NULL, NULL),
(185, 3, 77, 70, '', '2026-11-11 17:15:34', '2026-11-11 17:20:06', 'Earring prices + Ad copy.pdf', 'f347dd21d224264206fec3c26ce42ab74254cac1a5cfdc4b.pdf', 'application/pdf', 35608),
(186, 3, 77, 70, 'https://drive.google.com/drive/folders/1fFkUh1CDOTCFoYaQK9D03CCBcaiWsbQc?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-11 17:15:40', '2026-11-11 17:20:06', NULL, NULL, NULL, NULL),
(187, 3, 70, 71, 'https://drive.google.com/drive/folders/1uUAG7NbMnLZUM23u6WRndkAR5KKvunS_ drive ka link hn btaye phir main desinger ko task assign krta hn', '2026-11-11 17:20:40', '2026-11-13 13:27:25', NULL, NULL, NULL, NULL),
(188, 3, 70, 77, '', '2026-11-11 17:21:20', '2026-11-11 17:21:24', 'Earring prices + Ad copy.pdf', '1e7e89a9376c932842a686c0e7c898147ef560cdb365cf81.pdf', 'application/pdf', 35608),
(189, 3, 74, 70, 'Create a Video on Skin Radiance', '2026-11-11 17:24:02', '2026-11-11 17:24:19', NULL, NULL, NULL, NULL),
(190, 3, 77, 70, 'Pallak — Rs. 5,500 | Rs. 8̶,̶5̶0̶0̶\r\nFarishy — Rs. 7,500 | Rs. 9̶,̶0̶0̶0̶\r\nAlara Navy — Rs. 6,500 | Rs. 1̶2̶,̶5̶0̶0̶\r\nBlack Dust — Rs. 10,500 | Rs. 1̶2̶,̶5̶0̶0̶\r\nAnishy — Rs. 15,000 | Rs. 1̶9̶,̶0̶0̶0̶\r\nAlara Fuchsia — Rs. 6,500 | Rs. 1̶2̶,̶5̶0̶0̶\r\nNile — Rs. 9,900 | Rs. 1̶2̶,̶5̶0̶0̶\r\nChaitam Beauty — Rs. 15,000 | Rs. 1̶8̶,̶0̶0̶0̶\r\nSamrin — Rs. 8,500 | Rs. 9̶,̶5̶0̶0̶\r\nMeena Chandbali — Rs. 9,500 | Rs. 1̶2̶,̶5̶0̶0̶\r\nMifra Oversized Ring — Rs. 9,500 | Rs. 1̶4̶,̶5̶0̶0̶\r\nAira Kundan — Rs. 12,500 | Rs. 1̶4̶,̶5̶0̶0̶\r\nCile — Rs. 9,900 | Rs. 1̶2̶,̶5̶0̶0̶\r\nShireen — Rs. 10,500 | Rs. 1̶2̶,̶5̶0̶0̶\r\n\r\nThe Clearance Sale Live Now!\r\nWhether it\'s a wedding, a festive gathering, or a moment worth dressing up for, find a piece that speaks to your style.\r\nDon\'t wait too long — your favourite design might be someone else\'s pick!', '2026-11-11 17:24:11', '2026-11-11 17:24:16', NULL, NULL, NULL, NULL),
(191, 3, 74, 70, 'REELS', '2026-11-11 17:24:33', '2026-11-11 17:24:53', NULL, NULL, NULL, NULL),
(192, 3, 74, 70, 'delete', '2026-11-11 17:24:46', '2026-11-11 17:24:53', NULL, NULL, NULL, NULL),
(193, 3, 75, 70, 'Skin Radiance Clinic', '2026-11-11 17:27:25', '2026-11-11 17:27:36', NULL, NULL, NULL, NULL),
(194, 3, 75, 70, '2 posts design', '2026-11-11 17:28:11', '2026-11-11 17:28:13', NULL, NULL, NULL, NULL),
(195, 3, 75, 70, 'reel covers', '2026-11-11 17:28:24', '2026-11-11 17:28:29', NULL, NULL, NULL, NULL),
(196, 3, 75, 70, 'azure', '2026-11-11 17:28:28', '2026-11-11 17:28:29', NULL, NULL, NULL, NULL),
(197, 3, 75, 70, 'Create Post For Regal Dental Clinic 22 to 28', '2026-11-11 17:29:49', '2026-11-11 17:30:57', NULL, NULL, NULL, NULL),
(198, 3, 75, 70, 'Create Post 17 to 22 in Regal Dental Clinic', '2026-11-11 17:30:25', '2026-11-11 17:30:57', NULL, NULL, NULL, NULL),
(199, 3, 75, 70, 'Design Post 11 to 16 in Regal Dental Clinic', '2026-11-11 17:30:50', '2026-11-11 17:30:57', NULL, NULL, NULL, NULL),
(200, 3, 77, 70, 'https://drive.google.com/drive/folders/10HbeKkvAjx0EaaoRBlB9rM-6uZsj6wgb', '2026-11-12 15:10:51', '2026-11-12 15:11:08', NULL, NULL, NULL, NULL),
(201, 3, 70, 77, 'https://drive.google.com/drive/folders/10HbeKkvAjx0EaaoRBlB9rM-6uZsj6wgb', '2026-11-12 15:11:09', '2026-11-12 15:11:09', NULL, NULL, NULL, NULL),
(202, 3, 77, 70, 'A Royal Touch to Your Style!\r\nInspired by the timeless elegance of Hyderabad, this collection brings together traditional charm and statement-worthy designs. For the moments when ordinary just isn\'t enough. ✨\r\n\r\nFind Your Perfect Match Today\r\nYour Favourite Piece Awaits\r\nIt\'s Time To Go Traditional', '2026-11-12 15:43:35', '2026-11-12 18:02:07', NULL, NULL, NULL, NULL),
(203, 3, 70, 74, 'https://drive.google.com/file/d/1IlQuzN0FipkS5V_I4Ss8AoY9wAhweZ22/view', '2026-11-12 15:45:59', '2026-11-12 15:46:03', NULL, NULL, NULL, NULL),
(204, 3, 70, 69, 'Yesterday Video: https://drive.google.com/drive/folders/1jBt-XDGFlQh5OIMSMZzCdzilMGV6MKvg', '2026-11-12 16:19:25', '2026-11-24 10:54:18', NULL, NULL, NULL, NULL),
(205, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '1.JPG', 'd9d13a5c8d6240d0a7680074ab9a31049f53a2d38853dbe7.jpg', 'image/jpeg', 142158),
(206, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '3.JPG', '8123bfc194623c716cb25aecceec98cee9d190496405a503.jpg', 'image/jpeg', 137449),
(207, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '4.JPG', '6be63f5f2fb5f36951a4c0a34cb0eba06d32a2d5d97cd28a.jpg', 'image/jpeg', 186470),
(208, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '5.JPG', '1858256047a61e13008ac1c253e3c6c9d8b4a6b19997149c.jpg', 'image/jpeg', 168587),
(209, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '6.JPG', 'aa4a3b455874d186de70f65474b96858d910b5bc99481a3b.jpg', 'image/jpeg', 171982),
(210, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '7.JPG', 'bc7f1fca688321984c025e1fde6eb89ef850b4279b60cda9.jpg', 'image/jpeg', 149961),
(211, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '8.JPG', '96d5759be03e8b3e5f9111619cf6276744e79ce07014a075.jpg', 'image/jpeg', 132133),
(212, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '9.JPG', '0ce50f4114005d6e12df20a25469504aef66cd1d95facdd2.jpg', 'image/jpeg', 131089),
(213, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', '10.JPG', '9885d2c80ed63e2b20faf7222992e11b2a46293c2b0e642e.jpg', 'image/jpeg', 173840),
(214, 3, 77, 69, '', '2026-11-12 16:35:41', '2026-11-26 16:54:11', 'Capture.JPG', 'c74ff39ae945bd19069e99d27a0fe220bfc7a0f4d670c80c.jpg', 'image/jpeg', 133544),
(215, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '11.JPG', '2308a266236ab356e720d907c1c81207b9223ba29b30bc64.jpg', 'image/jpeg', 148796),
(216, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '12.JPG', 'a5e489e49ce39bc411db201c06ad3a857d0e063473a92841.jpg', 'image/jpeg', 148753),
(217, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '13.JPG', '14733db6143dc9d1a09869ad3af5df72a110d17c45e730a5.jpg', 'image/jpeg', 110354),
(218, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '14.JPG', '1caea10fb156cb7f15822ca7c47997e130b1d22a459b5dde.jpg', 'image/jpeg', 132753),
(219, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '15.JPG', '2176beb0e046a944683446b2a415414b2c3ee10abd954b6f.jpg', 'image/jpeg', 149986),
(220, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '16.JPG', 'dddd37d80039ca22c895b0aa97c373dc85b272c18547bdc7.jpg', 'image/jpeg', 134076),
(221, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '17.JPG', '2b425f994637d3a23727279548ae27dbe31acdb4cc1b5e60.jpg', 'image/jpeg', 151095),
(222, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '18.JPG', 'f8aff37735a47d6cc53375676c5dfce68a60e905f0e78a6c.jpg', 'image/jpeg', 185858),
(223, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '19.JPG', '1dff13737a17c5f6615fa6fe523d88903c55582bf5af2b32.jpg', 'image/jpeg', 141140),
(224, 3, 77, 69, '', '2026-11-12 16:36:08', '2026-11-26 16:54:11', '20.JPG', '808c6742c19cbdec100def0b26aedd02163be1d223596e51.jpg', 'image/jpeg', 172845),
(225, 3, 74, 70, 'Create a Regal Dental Clinic Videos', '2026-11-12 17:58:32', '2026-11-12 17:58:35', NULL, NULL, NULL, NULL),
(226, 3, 70, 69, 'Create a Regal Dental Clinic Videos', '2026-11-12 17:59:17', '2026-11-24 10:54:18', NULL, NULL, NULL, NULL),
(227, 3, 74, 70, 'Create a regal Dental Clinic Video', '2026-11-12 18:12:46', '2026-11-12 18:12:50', NULL, NULL, NULL, NULL),
(228, 3, 70, 74, 'Skin Radiance Clinic Sialkot, Meta Ray-Ban Style Reel', '2026-11-12 18:24:44', '2026-11-12 18:24:58', NULL, NULL, NULL, NULL),
(229, 3, 70, 74, 'https://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz', '2026-11-13 10:44:40', '2026-11-13 10:44:51', NULL, NULL, NULL, NULL),
(230, 3, 77, 69, 'For Acne Scars : \r\n1. How many sessions are required for acne treatment?\r\nUsually, 4–6 sessions are recommended, depending on your acne condition.\r\nHow severe is your acne?\r\n2. How long does it take to see results?\r\nResults vary depending on your skin condition, but improvement may be visible after a few sessions. Have you tried any acne treatment before?\r\n3. Is the treatment painful?\r\nMost acne treatments are comfortable, with minimal discomfort. Would you like to know more about the procedure?\r\n\r\n\r\nFor Weight Loss treatment : \r\n1. How many sessions are required for slimming drip treatment?\r\nThe number of sessions depends on your body condition and treatment goals. Have you had any slimming treatments before?\r\n2. How soon can I see results?\r\nResults vary from person to person and their goal. What are your main weight-loss goals?\r\n3. Is the slimming drip treatment safe?\r\nSafety depends on your health and the ingredients used. A consultation is recommended before starting. Would you like to book a consultation?', '2026-11-13 12:40:35', '2026-11-26 16:54:11', NULL, NULL, NULL, NULL),
(231, 3, 70, 71, 'https://drive.google.com/drive/u/2/folders/1jBt-XDGFlQh5OIMSMZzCdzilMGV6MKvg', '2026-11-13 13:06:46', '2026-11-13 13:27:25', NULL, NULL, NULL, NULL),
(232, 3, 70, 71, 'video apporove hogi hi', '2026-11-13 13:06:52', '2026-11-13 13:27:25', NULL, NULL, NULL, NULL),
(233, 3, 70, 71, 'https://drive.google.com/drive/u/2/folders/1jBt-XDGFlQh5OIMSMZzCdzilMGV6MKvg', '2026-11-13 13:28:58', '2026-11-13 13:29:00', NULL, NULL, NULL, NULL),
(234, 3, 74, 70, 'Shareen Blogger Testmonial', '2026-11-13 13:33:32', '2026-11-13 13:33:34', NULL, NULL, NULL, NULL),
(235, 3, 70, 78, 'Shareen Blogger Testmonial done', '2026-11-13 13:34:11', NULL, NULL, NULL, NULL, NULL),
(236, 3, 70, 75, '', '2026-11-13 14:17:07', '2026-11-13 14:18:27', '1794394585_6af449d98181f_Welcome 2.jpg', '78837d23d8a2ffeaac9e7628ead9d687dceaa5cec8cec9b4.jpg', 'image/jpeg', 1420075),
(237, 3, 74, 70, 'Hydrafacial', '2026-11-13 14:53:25', '2026-11-13 14:53:36', NULL, NULL, NULL, NULL),
(238, 3, 77, 70, '', '2026-11-13 15:01:57', '2026-11-13 15:02:27', 'Ad copy + FAQs.pdf', '206d77a1b215755fb1014de0e7c52d74045f17fdfa82210d.pdf', 'application/pdf', 43776),
(239, 3, 70, 77, '', '2026-11-13 15:02:44', '2026-11-13 15:02:44', 'Ad copy + FAQs.pdf', '334cd7ea9ba09a673295f9d38e41df4b1cfb2b9108bbb496.pdf', 'application/pdf', 43776),
(240, 3, 70, 71, 'Remove \r\n\r\n\r\nIDEA NO 2\r\n On the Left: Day vs Night\r\nHeadline: DAY SHIFT. (white) / NIGHT SHIFT. (yellow)\r\nSub-headline: Bright in sunlight. Brilliant after dark.\r\nImage: Split-frame of the same screen in harsh afternoon sun and at night\r\n\r\n\r\n\r\nIDEA NO 3\r\n On the Left: 11.11 Sale\r\nHeadline: 11.11 IS COMING. (white) / IS YOUR AD READY? (yellow)\r\nSub-headline: Book your screen before the sale rush.\r\nImage: Night road with a big “11.11” glowing on the LED screen, shopping bags in the foreground\r\n\r\n\r\nSUNRISE - CONTENT PLAN\r\nIDEA NO 1\r\n In the Center: Load Shedding Special\r\nHeadline: LIGHTS OUT? (white) / SCREEN STAYS ON (yellow)\r\nSub-headline: Solar-powered displays. No gaps, no downtime.\r\nImage: A dark Islamabad street with a power cut, while one screen glows, powered by solar panels on the pole.\r\n\r\n\r\nIDEA NO 4\r\n On the Right: 5 Seconds\r\nHeadline: YOU HAVE 5 SECONDS. (white) / MAKE THEM COUNT. (yellow)\r\nSub-headline: Ads that get noticed at signal speed.\r\nImage: Traffic signal with a countdown timer, and a screen glowing above the cars.\r\n\r\n\r\n\r\nIDEA NO 10\r\n On the Right: Fun Fact\r\nHeadline: DID YOU KNOW? (white) / 8 IN 10 NOTICE (yellow)\r\nSub-headline: Digital screens get noticed more than static boards.\r\nImage: Bold number on a night road background. (Please verify any stat before posting, or use a softer claim.)\r\n    \r\n\r\n\r\nIDEA NO 7\r\n On the Right: Rain Ready\r\nHeadline: RAIN OR SHINE (white) / WE SHINE (yellow)\r\nSub-headline: Weatherproof screens built for Pakistan.\r\nImage: Wet Islamabad road with reflections, and a screen glowing through the rain.', '2026-11-13 15:06:08', '2026-11-13 15:15:52', NULL, NULL, NULL, NULL),
(241, 3, 70, 78, 'https://www.instagram.com/p/DfUHiZsNIyD/', '2026-11-13 15:14:03', NULL, NULL, NULL, NULL, NULL),
(242, 3, 70, 71, 'https://www.instagram.com/p/DfUHiZsNIyD/', '2026-11-13 15:15:39', '2026-11-13 15:15:52', NULL, NULL, NULL, NULL),
(243, 3, 75, 70, 'Zevargram Post\r\nya remove kar', '2026-11-13 15:34:36', '2026-11-16 10:35:05', NULL, NULL, NULL, NULL),
(244, 3, 75, 70, 'Design for Azure\r\nya be remoe kara', '2026-11-13 15:35:09', '2026-11-16 10:35:05', NULL, NULL, NULL, NULL),
(245, 3, 70, 71, 'https://drive.google.com/drive/u/2/folders/14XLDGIIxcUErBJBjTBD0POUxR9QzT0-B', '2026-11-13 16:16:05', '2026-11-13 16:18:56', NULL, NULL, NULL, NULL),
(246, 4, 82, 81, 'hello', '2026-11-14 18:03:33', '2026-11-14 18:38:06', NULL, NULL, NULL, NULL),
(247, 4, 81, 84, 'Hello', '2026-11-14 18:38:10', NULL, NULL, NULL, NULL, NULL),
(248, 3, 74, 77, 'https://drive.google.com/drive/folders/1fRgH9rcFbfRV1W5babEuO606V4Wqgwdr', '2026-11-16 11:13:06', '2026-11-16 11:13:35', NULL, NULL, NULL, NULL),
(249, 3, 74, 77, 'https://drive.google.com/drive/folders/1fRgH9rcFbfRV1W5babEuO606V4Wqgwdr', '2026-11-16 11:18:39', '2026-11-16 11:18:42', NULL, NULL, NULL, NULL),
(250, 3, 77, 74, 'naeemabid912@gmail.com', '2026-11-16 11:20:34', '2026-11-16 11:20:44', NULL, NULL, NULL, NULL),
(251, 3, 75, 70, 'Create a Design for the aura by qasraj\r\nmove task', '2026-11-16 13:16:48', '2026-11-16 13:17:43', NULL, NULL, NULL, NULL),
(252, 3, 75, 70, '3 post design from CP', '2026-11-16 13:26:37', '2026-11-16 13:26:58', NULL, NULL, NULL, NULL),
(253, 3, 75, 70, 'reel cover', '2026-11-16 13:26:54', '2026-11-16 13:26:58', NULL, NULL, NULL, NULL),
(254, 3, 75, 70, 'Create Post For Regal Dental Clinic 22 to 28', '2026-11-16 13:29:15', '2026-11-16 13:40:17', NULL, NULL, NULL, NULL),
(255, 3, 75, 70, 'Create Post 17 to 22 in Regal Dental Clinic', '2026-11-16 13:29:36', '2026-11-16 13:40:17', NULL, NULL, NULL, NULL),
(256, 3, 75, 70, 'Design Post 11 to 16 in Regal Dental Clinic', '2026-11-16 13:30:04', '2026-11-16 13:40:17', NULL, NULL, NULL, NULL),
(257, 3, 70, 75, 'https://docs.google.com/document/d/1CIK-6zh-73MPHTsL-klsIPbnoBorwPiEFG9ywSRJbsM/edit?tab=t.0', '2026-11-16 14:57:25', '2026-11-18 12:28:19', NULL, NULL, NULL, NULL),
(258, 3, 70, 75, 'is docs ky kitnay designs bnaye hn apnay', '2026-11-16 14:57:37', '2026-11-18 12:28:19', NULL, NULL, NULL, NULL),
(259, 3, 70, 75, 'Create Post 17 to 22 in Regal Dental Clinic title', '2026-11-16 14:58:00', '2026-11-18 12:28:19', NULL, NULL, NULL, NULL),
(260, 3, 70, 71, 'https://drive.google.com/drive/u/2/folders/10FKMeNMN1R3DfRj9ikY95NuWCRyjdmYP', '2026-11-16 17:58:05', '2026-11-17 11:13:32', NULL, NULL, NULL, NULL),
(261, 3, 74, 70, 'AI REELS for dental', '2026-11-17 10:23:07', '2026-11-17 10:24:29', NULL, NULL, NULL, NULL),
(262, 3, 74, 70, 'AI VIDEOS', '2026-11-17 10:23:46', '2026-11-17 10:24:29', NULL, NULL, NULL, NULL),
(263, 3, 74, 70, 'Zevargram -Clearance Sale Video', '2026-11-17 10:24:06', '2026-11-17 10:24:29', NULL, NULL, NULL, NULL),
(264, 3, 70, 71, 'https://drive.google.com/drive/u/2/folders/10FKMeNMN1R3DfRj9ikY95NuWCRyjdmYP', '2026-11-17 11:13:23', '2026-11-17 11:13:32', NULL, NULL, NULL, NULL),
(265, 3, 74, 70, 'Create a Videos Aura By Qasraj', '2026-11-17 11:47:50', '2026-11-17 11:47:51', NULL, NULL, NULL, NULL),
(266, 3, 70, 71, '', '2026-11-17 12:59:33', '2026-11-17 12:59:55', '1794815759_6afab70f3f7ca_Zirconium crown.jpg', '79488f7b13748d14e42efad142df52026a730e7735b369f3.jpg', 'image/jpeg', 238451),
(267, 3, 70, 74, 'Create a Clestial Rediance Video', '2026-11-17 13:58:01', '2026-11-17 13:58:19', NULL, NULL, NULL, NULL),
(268, 3, 70, 71, 'https://drive.google.com/drive/u/2/folders/1RBoJAAk71RAGPXzLQ06lWr68xkpjngqB', '2026-11-17 15:19:19', NULL, NULL, NULL, NULL, NULL),
(269, 3, 70, 71, 'https://drive.google.com/drive/u/2/folders/1uhNPeO973RoP5whPZeQDs5yQZN_UKDrN', '2026-11-17 15:19:26', NULL, NULL, NULL, NULL, NULL),
(270, 3, 77, 74, 'https://www.instagram.com/reel/Dew-H69Kq6F/?xtok=dmZjb2dlOGcwaTg1', '2026-11-17 17:48:35', '2026-11-17 18:13:54', NULL, NULL, NULL, NULL),
(271, 3, 77, 74, 'https://www.instagram.com/reel/DeqqCQYI467/?psln=dHY2Mzg1cmpwbnQ3', '2026-11-17 17:48:57', '2026-11-17 18:13:54', NULL, NULL, NULL, NULL),
(272, 3, 74, 70, 'Creata a regal Dental clinic video 13 nov', '2026-11-18 11:24:37', '2026-11-18 11:24:41', NULL, NULL, NULL, NULL),
(273, 3, 77, 74, 'https://www.instagram.com/reel/DfUuscdB-Ek/?cnvx=MWQ5OGlkcTBqNG81MQ==', '2026-11-18 11:27:44', '2026-11-18 11:32:18', NULL, NULL, NULL, NULL),
(274, 3, 77, 74, 'https://www.pinterest.com/pin/663718063867040491/', '2026-11-18 11:31:17', '2026-11-18 11:32:18', NULL, NULL, NULL, NULL),
(275, 3, 76, 71, 'https://www.instagram.com/p/DbSDm_7AY4O/?obrf=YmZnOGxhcDJvbHZ1&img_index=1', '2026-11-18 11:36:29', '2026-11-18 11:40:06', NULL, NULL, NULL, NULL),
(278, 3, 70, 76, 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', '2026-11-18 13:47:05', '2026-11-18 14:31:44', NULL, NULL, NULL, NULL),
(279, 3, 70, 76, 'Dr Sufuyan', '2026-11-18 13:47:09', '2026-11-18 14:31:44', NULL, NULL, NULL, NULL),
(280, 3, 76, 70, 'Designs for Nail Therapy 17 November', '2026-11-18 14:31:48', '2026-11-18 14:32:01', NULL, NULL, NULL, NULL),
(281, 3, 74, 77, 'https://drive.google.com/drive/folders/1jIfhouJKsf69ls7Wyrkdi8e0-wOf1WkR', '2026-11-18 16:39:16', '2026-11-18 16:39:48', NULL, NULL, NULL, NULL),
(282, 3, 70, 74, 'https://www.instagram.com/skinradiance.aesthetics/', '2026-11-19 16:54:38', '2026-11-19 17:52:32', NULL, NULL, NULL, NULL),
(283, 3, 77, 74, 'One Session = 8,000\r\n6 Sessions = 45,000', '2026-11-19 17:52:24', '2026-11-20 14:27:31', NULL, NULL, NULL, NULL),
(284, 3, 74, 70, 'Create a Regal Dental Clinic Video', '2026-11-19 17:52:34', '2026-11-19 17:54:23', NULL, NULL, NULL, NULL),
(285, 3, 70, 74, 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', '2026-11-20 10:02:14', '2026-11-20 10:02:21', NULL, NULL, NULL, NULL),
(286, 3, 75, 70, 'Create a Braces design', '2026-11-20 13:16:54', '2026-11-20 13:16:58', NULL, NULL, NULL, NULL),
(287, 3, 70, 74, 'Create a Regal Dental Clinic Video', '2026-11-20 16:22:44', '2026-11-20 16:22:57', NULL, NULL, NULL, NULL),
(288, 3, 74, 70, 'https://drive.google.com/drive/folders/1ljTbb7ApJQZB2zypEiOuMyTB6g7M-HIY', '2026-11-20 16:56:19', '2026-11-20 16:56:22', NULL, NULL, NULL, NULL),
(289, 3, 74, 70, 'https://drive.google.com/drive/u/0/folders/1x3TFQwiUhNKGHt-p0O4zG07hUWadqGnb', '2026-11-20 16:56:32', '2026-11-20 16:56:34', NULL, NULL, NULL, NULL),
(290, 3, 77, 75, '', '2026-11-20 17:03:19', '2026-11-20 17:03:26', 'Bridal Makeup Reference Image.jpg', 'aeb419630a767f44b47c8814ecb1167ab4f9e407d58192fe.jpg', 'image/jpeg', 86214),
(291, 3, 77, 74, 'https://www.instagram.com/reel/DdgEt2mqn3k/?fqnt=NmdkbW4zaTBzanA2', '2026-11-20 17:08:30', '2026-11-20 17:08:41', NULL, NULL, NULL, NULL);
INSERT INTO `chat_messages` (`id`, `organization_id`, `sender_id`, `recipient_id`, `message`, `created_at`, `read_at`, `attachment_name`, `attachment_path`, `attachment_mime`, `attachment_size`) VALUES
(292, 3, 76, 70, 'http://192.168.18.105/TaskMangement/Task.php?view_task=423', '2026-11-23 11:45:37', '2026-11-23 11:45:40', NULL, NULL, NULL, NULL),
(293, 3, 76, 70, 'http://192.168.18.105/TaskMangement/Task.php?view_task=423', '2026-11-23 11:45:38', '2026-11-23 11:45:40', NULL, NULL, NULL, NULL),
(294, 3, 70, 76, 'http://192.168.18.105/Marketing/', '2026-11-23 12:43:24', '2026-11-23 12:43:38', NULL, NULL, NULL, NULL),
(295, 3, 70, 74, 'http://192.168.18.105/Marketing/', '2026-11-23 12:43:26', '2026-11-23 12:44:06', NULL, NULL, NULL, NULL),
(296, 3, 70, 77, 'http://192.168.18.105/Marketing/', '2026-11-23 12:43:30', '2026-11-23 12:43:32', NULL, NULL, NULL, NULL),
(297, 3, 70, 76, 'http://localhost/ShamiMarketing/', '2026-11-23 12:45:18', '2026-11-23 12:45:19', NULL, NULL, NULL, NULL),
(298, 3, 70, 77, 'http://localhost/ShamiMarketing/', '2026-11-23 12:45:26', '2026-11-23 12:45:32', NULL, NULL, NULL, NULL),
(299, 3, 70, 77, '192.168.18.105/ShamiMarketing/', '2026-11-23 12:46:18', '2026-11-23 12:46:20', NULL, NULL, NULL, NULL),
(300, 3, 70, 76, '192.168.18.105/ShamiMarketing/', '2026-11-23 12:46:20', '2026-11-23 12:46:21', NULL, NULL, NULL, NULL),
(301, 3, 74, 70, 'https://drive.google.com/drive/u/0/folders/1xTDnVZsNpU_jdgJAmuGo9SSWSUQVkZ-k', '2026-11-23 14:12:41', '2026-11-23 14:12:44', NULL, NULL, NULL, NULL),
(302, 3, 74, 70, 'Create a Clestial Rediance Video', '2026-11-23 14:13:54', '2026-11-23 14:13:56', NULL, NULL, NULL, NULL),
(303, 3, 76, 70, 'http://192.168.18.105/TaskMangement/Task.php?view_task=377', '2026-11-23 15:06:00', '2026-11-23 15:06:33', NULL, NULL, NULL, NULL),
(304, 3, 77, 74, 'کیا آپ بھی صبح اٹھتے ہی کمر  may درد محسوس کرتے ہیں؟ یا زیادہ دیر بیٹھنے، چلنے پھرنے اور سیڑھیاں چڑھنے میں تکلیف ہوتی ہے؟\r\nکبھی روزمرہ کے کام مشکل ہو جاتے ہیں to کبھی اپنی پسندیدہ activities چھوڑنی پڑتی ہیں، اور کبھی چھوٹے چھوٹے کاموں کے لیے بھی دوسروں کی مدد لینی پڑتی ہے۔\r\nلیکن کیا آپ جانتے ہیں کہ درد کو نظر انداز کرنا یا اسے اپنی زندگی کا حصہ سمجھ لینا ضروری نہیں؟\r\nAzure Physiotherapy میں ہم آپ کی تکلیف کو سمجھتے ہوئے ماہرین کے مشورے اور آپ کی ضرورت کے مطابق Personalized Physiotherapy فراہم کرتے ہیں۔\r\nہمارا مقصد صرف آپ کے درد کو کم کرنا نہیں، بلکہ آپ کے Muscles کو مضبوط بنانا، Physcial activities کو بہتر بنانا اور آپ کو دوبارہ اعتماد کے ساتھ اپنی روزمرہ کی life جاری رکھنے کے قابل بنانا ہے۔\r\nکیونکہ صحت یابی کا مطلب صرف درد سے نجات نہیں، بلکہ دوبارہ ایک بہتر اور صحت مند زندگی کی طرف لوٹنا ہے۔\r\nتو آج ہی Azure Physiotherapy میں اپنی  (Free Consultation) بک کروائیں اور اپنی صحت کی بہتری کی طرف پہلا قدم بڑھائیں!', '2026-11-23 15:54:16', '2026-11-23 15:54:32', NULL, NULL, NULL, NULL),
(305, 3, 77, 74, 'Kya ap bh subha uthety he kamar may drd mahsoos krty hen? Ya zyada der bethny, chalny phirny, orh sirhiyan charhny may taqleef ka samna krna prhta h?\r\nKbhi roz marrah k kam mushkil ho jaty hen tu kbhi apni pasandida activities chorhni prhti hen, oor kbhi choty choty kamon k lye dosron ki madad leni prhti h. \r\n\r\nLekin kya ap janty hen k drd ko nazar andaz krna ya isy apni zindagi ka hissa smjh lena zarori nhi. \r\n\r\nAzure Physiotherapy may hm ap ki taqleef ko smjhty hue experts consultation or ap ki zrurat k mutabiq personalized treatment farahim krty hen. \r\n\r\nHamara maqsad sirf ap k drd ko km krna nahi, bul k ap k muscles ko mazboot bnana, ap ki phsycial actvities ko bahal krna, or ap ko dobara conifdence k sth jeeny k qabil bnana h. q k sehatyabi k mtlb sirf dard sy nijaat nhi, bul k dobara 1 behtr or sehat mand zindagi ki taraf lotna h. \r\n\r\nTu aj he Azure Physiotherapy may apni Free Consultation Book krwayn or apni sehat ki behtari ki taraf pehla qadam brhayn.', '2026-11-23 16:12:27', '2026-11-23 16:12:51', NULL, NULL, NULL, NULL),
(306, 3, 70, 76, 'https://drive.google.com/drive/folders/1I8yaBB_YqQr57eKuRGR6r9hBvQatB5-1', '2026-11-24 10:19:21', '2026-11-24 10:24:41', NULL, NULL, NULL, NULL),
(307, 3, 77, 74, 'Her bachy ka seekhny, cheezon ko smjhny, or apny aas pass k logon sy interaction ka aik apna andaz hota h. Specially, Autism Spectrum Disorder, Yani ASD sy deal krny waly bchon ko understand krna, in ki zaroriyat ko pehchanena, or inhen sahi guide krna in ki growth k lye bht Important hota h. \r\n\r\nAzure Behavioural Therapy may hum autism ki problem face krny waly bchon ko in ki individual need k according behavioural siupport provide krty hen. Jis sy inhen cheezon ko understand krny, apni abilities ko behtr banany or apni daily activities may zyada behtr tareeqa sy hissa leny may madad milti h. \r\n\r\nHamari Clinical Psychologist, Miss Ruqaiya Nadeem, International Behavioural Therapy may Certificatied hony k sth, apni expertise ki wajah sy worldwide recognize ki jati hen, or 3 saal sy Neurodiverse bchon k sth kam kr rhi hen. Jis may Autism, ADHD, Intellectual disability, learning disability, or down syndrome jc problems sy deal krny waly bchon ki behavioural therapies shamil hen. \r\n\r\nHamary han her bchy ko individual support or guidance provide ki jati ha ta k wo apni abilities k according seekh kr apni daily life may achy sy grow kr sky. \r\n\r\nAp k bachy ki behtreen nashunuma k lye sahi waqt pr right guidance bht important hoti h. Aj he apny bchon ki personal development k lye Miss Ruqaiya Nadeem k sth apni consultation book krwayn.', '2026-11-24 13:04:10', '2026-11-24 14:28:28', NULL, NULL, NULL, NULL),
(308, 3, 77, 74, '---', '2026-11-24 14:52:13', '2026-11-24 14:52:15', NULL, NULL, NULL, NULL),
(309, 3, 77, 74, 'ہر بچے کا سیکھنے، چیزوں کو سمجھنے، اور اپنے آس پاس کے لوگوں سے انٹریکشن کا ایک اپنا انداز ہوتا ہے۔ اسپیشلی، آٹزم اسپیکٹرم ڈس آرڈر، یعنی اے ایس ڈی سے ڈیل کرنے والے بچوں کو انڈرسٹینڈ کرنا، ان کی ضروریات کو پہچاننا، اور انہیں صحیح گائیڈ کرنا ان کی گروتھ کے لیے بہت امپورٹنٹ ہوتا ہے۔\r\n\r\nایزور بیہیویئرل تھیراپی میں ہم آٹزم کی پرابلم فیس کرنے والے بچوں کو ان کی individual نیڈ کے اکورڈنگ بیہیویئرل سپورٹ پرووائیڈ کرتے ہیں۔ جس سے انہیں چیزوں کو انڈرسٹینڈ کرنے، اپنی abilities کو بہتر بنانے اور اپنی ڈیلی ایکٹیویٹیز میں زیادہ بہتر طریقے سے حصہ لینے میں مدد ملتی ہے۔\r\n\r\nہماری کلینیکل سائیکالوجسٹ، مس رقیہ ندیم، انٹرنیشنل بیہیویئرل تھیراپی میں سرٹیفائیڈ ہونے کے ساتھ، اپنی ایکسپرٹیز کی وجہ سے ورلڈ وائیڈ ریکگنائز کی جاتی ہیں، اور 3 سال سے نیورو ڈائیورس بچوں کے ساتھ کام کر رہی ہیں۔ جس میں آٹزم، اے ڈی ایچ ڈی، انٹلیکچوئل ڈس ایبلٹی، لرننگ ڈس ایبلٹی، اور ڈاؤن سنڈروم جیسے پرابلمز سے ڈیل کرنے والے بچوں کی بیہیویئرل تھیراپیز شامل ہیں۔\r\n\r\nہمارے ہاں ہر بچے کو individual سپورٹ اور گائیڈنس پرووائیڈ کی جاتی ہے تاکہ وہ اپنی ایبیلیٹیز کے اکورڈنگ سیکھ کر اپنی ڈیلی لائف میں اچھے سے گرو کر سکے۔\r\n\r\nآپ کے بچے کی بہترین نشوونما کے لیے صحیح وقت پر رائٹ گائیڈنس بہت امپورٹنٹ ہوتی ہے۔ آج ہی اپنے بچوں کی پرسنل ڈیولپمنٹ کے لیے مس رقیہ ندیم کے ساتھ اپنی کنسلٹیشن بک کروائیں۔', '2026-11-24 14:52:15', '2026-11-24 14:52:19', NULL, NULL, NULL, NULL),
(310, 3, 74, 77, 'https://drive.google.com/drive/u/0/folders/1TQmohVYjcV8ys4URspc8DdBgV8l4IdGn', '2026-11-24 15:11:11', '2026-11-24 15:11:15', NULL, NULL, NULL, NULL),
(311, 3, 70, 77, 'Marketer@gmail.com', '2026-11-24 16:10:42', '2026-11-24 16:10:49', NULL, NULL, NULL, NULL),
(312, 3, 70, 77, 'https://docs.google.com/spreadsheets/d/1eb76KoD52Qx_PHNycJs9QxGAW6OtrZS5/edit?gid=1445218411#gid=1445218411', '2026-11-25 10:29:54', '2026-11-25 10:31:53', NULL, NULL, NULL, NULL),
(313, 3, 70, 75, 'https://docs.google.com/spreadsheets/d/1eb76KoD52Qx_PHNycJs9QxGAW6OtrZS5/edit?gid=199786647#gid=199786647', '2026-11-25 10:57:29', '2026-11-25 10:57:41', NULL, NULL, NULL, NULL),
(314, 3, 74, 70, 'https://www.instagram.com/p/DeI_FKMheTV/', '2026-11-25 11:20:46', '2026-11-25 11:26:37', NULL, NULL, NULL, NULL),
(315, 3, 70, 74, 'http://192.168.18.105:5050/login', '2026-11-25 11:37:41', '2026-11-25 11:37:58', NULL, NULL, NULL, NULL),
(316, 3, 70, 75, 'http://192.168.18.105:5050/login', '2026-11-25 11:37:43', '2026-11-25 11:37:58', NULL, NULL, NULL, NULL),
(317, 3, 70, 76, 'http://192.168.18.105:5050/login', '2026-11-25 11:37:47', '2026-11-25 11:38:01', NULL, NULL, NULL, NULL),
(318, 3, 70, 77, 'http://192.168.18.105:5050/login', '2026-11-25 11:37:49', '2026-11-25 11:38:07', NULL, NULL, NULL, NULL),
(319, 3, 75, 77, 'https://www.pinterest.com/pin/514888169918416210/', '2026-11-25 12:33:08', '2026-11-25 12:33:22', NULL, NULL, NULL, NULL),
(320, 3, 75, 77, 'https://www.pinterest.com/pin/1129277675352828238/', '2026-11-25 12:33:25', '2026-11-25 12:33:27', NULL, NULL, NULL, NULL),
(321, 3, 70, 71, 'Create design for dr sufyan', '2026-11-25 14:02:15', NULL, NULL, NULL, NULL, NULL),
(322, 3, 70, 71, 'check krain task', '2026-11-25 14:02:22', NULL, NULL, NULL, NULL, NULL),
(323, 3, 75, 70, 'Create implants before and after For Regal Dental', '2026-11-25 15:49:14', '2026-11-25 15:49:23', NULL, NULL, NULL, NULL),
(324, 3, 70, 74, 'https://drive.google.com/drive/u/2/folders/1Kiwot1iKfsgXbdHp2Xcyl6M7MXs7Wltf', '2026-11-26 15:09:42', '2026-11-26 16:46:20', NULL, NULL, NULL, NULL),
(325, 3, 69, 74, 'https://www.instagram.com/reel/DWQlULyCnn4/?avpt=MWphaDZhaHNreWMxbw==\r\nhttps://www.instagram.com/reels/DffhU1OCacs/', '2026-11-26 16:50:04', '2026-11-26 16:50:12', NULL, NULL, NULL, NULL),
(326, 3, 69, 74, 'https://www.instagram.com/p/DWbgtVHjDss/', '2026-11-26 16:51:23', '2026-11-26 16:51:35', NULL, NULL, NULL, NULL),
(327, 3, 69, 77, 'https://docs.google.com/document/d/1E1iotiLfLm6-sTUdZmtnMHut38zoxo5E8pR23ErWjSk/edit?usp=sharing', '2026-11-26 16:54:14', '2026-11-26 17:11:25', NULL, NULL, NULL, NULL),
(328, 3, 69, 77, 'https://docs.google.com/document/d/1E1iotiLfLm6-sTUdZmtnMHut38zoxo5E8pR23ErWjSk/edit?usp=sharing', '2026-11-26 16:54:18', '2026-11-26 17:11:25', NULL, NULL, NULL, NULL),
(329, 3, 69, 71, 'https://docs.google.com/document/d/1E1iotiLfLm6-sTUdZmtnMHut38zoxo5E8pR23ErWjSk/edit?usp=sharing', '2026-11-26 16:54:21', NULL, NULL, NULL, NULL, NULL),
(330, 3, 74, 69, 'https://drive.google.com/drive/folders/1sA7xm7lVvm3PXOYRbd1N6a09xVbS0G2H', '2026-11-26 17:00:05', '2026-11-26 17:00:59', NULL, NULL, NULL, NULL),
(331, 3, 69, 74, 'accesss?', '2026-11-26 17:01:13', '2026-11-26 17:01:26', NULL, NULL, NULL, NULL),
(332, 3, 74, 69, 'done', '2026-11-26 17:02:00', '2026-11-26 17:02:03', NULL, NULL, NULL, NULL),
(333, 3, 74, 69, 'https://drive.google.com/drive/folders/1oKM5zKnkvTdYxAY6-_Cje1YmcsJPx1Du', '2026-11-26 18:06:45', '2026-11-26 18:06:53', NULL, NULL, NULL, NULL),
(334, 3, 69, 70, 'Skinologypk\r\nTimberline', '2026-11-30 13:20:32', '2026-11-30 13:20:40', NULL, NULL, NULL, NULL),
(335, 3, 69, 70, 'Ghazal Salon', '2026-11-30 13:20:36', '2026-11-30 13:20:40', NULL, NULL, NULL, NULL),
(336, 3, 69, 70, 'sairas salon', '2026-11-30 13:20:39', '2026-11-30 13:20:40', NULL, NULL, NULL, NULL),
(337, 3, 69, 70, 'jugnus salon', '2026-11-30 13:20:42', '2026-11-30 13:20:43', NULL, NULL, NULL, NULL),
(338, 3, 69, 70, 'Elite hearing \r\nAdmire \r\nzetek coach ali\r\nsara english coach', '2026-11-30 13:23:38', '2026-11-30 13:23:40', NULL, NULL, NULL, NULL),
(339, 3, 69, 71, 'https://docs.google.com/document/d/1YKr9GAAAH7J0h2YHgsbydb0BIraY0lntAew6ZreNYlg/edit?usp=sharing', '2026-11-30 14:39:54', NULL, NULL, NULL, NULL, NULL),
(340, 3, 69, 71, 'zsoule', '2026-11-30 14:39:57', NULL, NULL, NULL, NULL, NULL),
(341, 3, 69, 71, 'the premium clinic Qnd A\r\nhttps://docs.google.com/document/d/1E1iotiLfLm6-sTUdZmtnMHut38zoxo5E8pR23ErWjSk/edit?usp=sharing', '2026-11-30 15:41:44', NULL, NULL, NULL, NULL, NULL),
(342, 3, 70, 78, ';2QjW0l?HgO db pass', '2026-11-30 16:00:24', NULL, NULL, NULL, NULL, NULL),
(343, 3, 70, 78, '5★', '2026-12-01 10:20:00', NULL, NULL, NULL, NULL, NULL),
(344, 3, 70, 78, 'uB6$t~+JdRGM', '2026-12-01 13:13:02', NULL, NULL, NULL, NULL, NULL),
(345, 3, 70, 78, 'ShamiTaskmanage', '2026-12-01 13:13:16', NULL, NULL, NULL, NULL, NULL),
(346, 3, 70, 78, 'shamitask', '2026-12-01 13:13:45', NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `daily_attendance`
--

CREATE TABLE `daily_attendance` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` int(11) NOT NULL,
  `organization_id` int(11) NOT NULL,
  `attendance_date` date NOT NULL,
  `check_in` datetime DEFAULT NULL,
  `check_out` datetime DEFAULT NULL,
  `overtime_work` tinyint(1) NOT NULL DEFAULT 0,
  `issues` text DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `daily_attendance`
--

INSERT INTO `daily_attendance` (`id`, `user_id`, `organization_id`, `attendance_date`, `check_in`, `check_out`, `overtime_work`, `issues`, `status`, `created_at`, `updated_at`) VALUES
(1, 78, 3, '2026-11-10', '2026-11-10 09:20:00', '2026-11-10 18:05:00', 0, NULL, 'Present', '2026-11-10 10:05:37', '2026-11-11 04:58:43'),
(2, 77, 3, '2026-11-10', '2026-11-10 21:00:00', NULL, 0, NULL, 'Present', '2026-11-10 10:25:07', '2026-11-16 05:32:09'),
(3, 77, 3, '2026-11-30', '2026-11-30 09:25:00', '2026-11-30 18:26:00', 1, NULL, 'Present', '2026-11-10 10:26:11', '2026-11-10 10:26:11'),
(4, 75, 3, '2026-11-10', '2026-11-10 15:32:00', '2026-11-10 17:54:55', 0, NULL, 'Present', '2026-11-10 10:32:22', '2026-11-10 12:54:55'),
(5, 81, 3, '2026-11-10', '2026-11-10 15:38:10', '2026-11-10 15:53:54', 0, 'ok Good Bye', 'Present', '2026-11-10 10:38:10', '2026-11-10 10:53:54'),
(8, 75, 3, '2026-10-29', '2026-10-29 09:00:00', '2026-10-29 18:00:00', 0, NULL, 'Present', '2026-11-10 11:01:25', '2026-11-10 11:14:48'),
(9, 75, 3, '2026-10-30', NULL, NULL, 0, NULL, 'Present', '2026-11-10 11:01:33', '2026-11-10 11:14:52'),
(13, 76, 3, '2026-11-10', '2026-11-10 09:20:00', '2026-11-10 16:30:00', 0, NULL, 'Present', '2026-11-10 11:05:33', '2026-11-11 04:57:20'),
(16, 77, 3, '2026-11-11', '2026-11-11 09:00:00', '2026-11-11 18:01:00', 0, NULL, 'Present', '2026-11-11 04:37:15', '2026-11-16 05:32:01'),
(17, 76, 3, '2026-11-11', '2026-11-11 09:00:00', '2026-11-11 16:21:48', 0, NULL, 'Present', '2026-11-11 04:45:44', '2026-11-11 11:21:48'),
(18, 74, 3, '2026-11-11', '2026-11-11 09:56:22', '2026-11-11 17:51:42', 0, NULL, 'Present', '2026-11-11 04:56:22', '2026-11-11 12:51:42'),
(21, 75, 3, '2026-11-11', '2026-11-11 09:58:08', '2026-11-11 17:59:23', 0, NULL, 'Present', '2026-11-11 04:58:08', '2026-11-11 12:59:23'),
(22, 78, 3, '2026-11-11', '2026-11-11 09:28:00', '2026-11-11 18:05:00', 0, NULL, 'Present', '2026-11-11 04:58:15', '2026-11-11 12:58:13'),
(28, 77, 3, '2026-11-12', '2026-11-12 21:00:00', NULL, 0, NULL, 'Present', '2026-11-12 09:18:59', '2026-11-16 05:31:53'),
(29, 74, 3, '2026-11-12', '2026-11-12 14:59:28', NULL, 0, NULL, 'Present', '2026-11-12 09:59:28', '2026-11-12 09:59:28'),
(30, 75, 3, '2026-11-13', '2026-11-13 12:00:42', NULL, 0, NULL, 'Present', '2026-11-13 07:00:42', '2026-11-13 07:00:42'),
(31, 77, 3, '2026-11-13', '2026-11-13 21:00:00', NULL, 0, NULL, 'Present', '2026-11-13 07:10:41', '2026-11-16 05:31:44'),
(32, 74, 3, '2026-11-13', '2026-11-13 12:12:14', '2026-11-13 18:12:49', 0, NULL, 'Present', '2026-11-13 07:12:14', '2026-11-13 13:12:49'),
(33, 76, 3, '2026-11-13', '2026-11-13 16:00:53', '2026-11-13 16:00:54', 0, NULL, 'Present', '2026-11-13 11:00:53', '2026-11-13 11:00:54'),
(34, 82, 4, '2026-11-14', '2026-11-14 18:08:33', '2026-11-14 18:08:55', 0, 'test', 'Present', '2026-11-14 13:08:33', '2026-11-14 13:08:55'),
(35, 84, 4, '2026-11-14', '2026-11-14 18:38:52', NULL, 0, NULL, 'Present', '2026-11-14 13:38:52', '2026-11-14 13:38:52'),
(36, 77, 3, '2026-11-16', '2026-11-16 09:00:00', NULL, 0, NULL, 'Present', '2026-11-16 04:59:49', '2026-11-16 05:28:38'),
(37, 76, 3, '2026-11-16', '2026-11-16 10:00:25', '2026-11-16 15:25:00', 0, NULL, 'Present', '2026-11-16 05:00:25', '2026-11-16 10:25:00'),
(38, 74, 3, '2026-11-16', '2026-11-16 10:28:23', '2026-11-16 16:06:19', 0, NULL, 'Present', '2026-11-16 05:28:23', '2026-11-16 11:06:19'),
(45, 75, 3, '2026-11-16', '2026-11-16 13:28:02', '2026-11-16 18:02:24', 0, NULL, 'Present', '2026-11-16 08:28:02', '2026-11-16 13:02:24'),
(46, 76, 3, '2026-11-17', '2026-11-17 10:12:21', '2026-11-17 15:28:39', 0, NULL, 'Present', '2026-11-17 05:12:21', '2026-11-17 10:28:39'),
(47, 77, 3, '2026-11-17', '2026-11-17 10:12:46', NULL, 0, NULL, 'Present', '2026-11-17 05:12:46', '2026-11-17 05:12:46'),
(48, 76, 3, '2026-11-18', '2026-11-18 09:34:48', '2026-11-18 15:30:57', 0, NULL, 'Present', '2026-11-18 04:34:48', '2026-11-18 10:30:57'),
(49, 77, 3, '2026-11-18', '2026-11-18 09:34:49', NULL, 0, NULL, 'Present', '2026-11-18 04:34:49', '2026-11-18 04:34:49'),
(50, 74, 3, '2026-11-18', '2026-11-18 09:50:00', '2026-11-18 18:11:00', 0, NULL, 'Present', '2026-11-18 04:50:35', '2026-11-18 04:51:25'),
(52, 75, 3, '2026-11-18', '2026-11-18 10:14:18', '2026-11-18 18:10:27', 0, NULL, 'Present', '2026-11-18 05:14:18', '2026-11-18 13:10:27'),
(53, 74, 3, '2026-11-19', '2026-11-19 09:59:29', '2026-11-19 18:06:13', 0, NULL, 'Present', '2026-11-19 04:59:29', '2026-11-19 13:06:13'),
(54, 77, 3, '2026-11-19', '2026-11-19 10:02:59', '2026-11-19 18:03:39', 0, NULL, 'Present', '2026-11-19 05:02:59', '2026-11-19 13:03:39'),
(55, 75, 3, '2026-11-19', '2026-11-19 10:10:08', NULL, 0, NULL, 'Present', '2026-11-19 05:10:08', '2026-11-19 05:10:08'),
(56, 76, 3, '2026-11-19', '2026-11-19 10:14:09', '2026-11-19 15:29:36', 0, NULL, 'Present', '2026-11-19 05:14:09', '2026-11-19 10:29:36'),
(57, 74, 3, '2026-11-20', '2026-11-20 09:59:05', '2026-11-20 18:05:58', 0, NULL, 'Present', '2026-11-20 04:59:05', '2026-11-20 13:05:58'),
(58, 77, 3, '2026-11-20', '2026-11-20 10:00:52', NULL, 0, NULL, 'Present', '2026-11-20 05:00:52', '2026-11-20 05:00:52'),
(59, 75, 3, '2026-11-20', '2026-11-20 10:00:56', '2026-11-20 18:12:43', 0, NULL, 'Present', '2026-11-20 05:00:56', '2026-11-20 13:12:43'),
(60, 76, 3, '2026-11-20', '2026-11-20 15:26:03', NULL, 0, NULL, 'Present', '2026-11-20 10:26:03', '2026-11-20 10:26:03'),
(61, 77, 3, '2026-11-23', '2026-11-23 09:58:22', NULL, 0, NULL, 'Present', '2026-11-23 04:58:22', '2026-11-23 04:58:22'),
(62, 74, 3, '2026-11-23', '2026-11-23 10:05:02', '2026-11-23 18:06:21', 0, NULL, 'Present', '2026-11-23 05:05:02', '2026-11-23 13:06:21'),
(63, 76, 3, '2026-11-23', '2026-11-23 15:21:41', '2026-11-23 15:21:53', 0, NULL, 'Present', '2026-11-23 10:21:41', '2026-11-23 10:21:53'),
(64, 74, 3, '2026-11-24', '2026-11-24 09:52:47', NULL, 0, NULL, 'Present', '2026-11-24 04:52:47', '2026-11-24 04:52:47'),
(65, 77, 3, '2026-11-24', '2026-11-24 09:52:49', NULL, 0, NULL, 'Present', '2026-11-24 04:52:49', '2026-11-24 04:52:49'),
(66, 78, 3, '2026-11-24', '2026-11-24 23:26:33', NULL, 0, NULL, 'Present', '2026-11-24 18:26:33', '2026-11-24 18:26:33'),
(67, 76, 3, '2026-11-25', '2026-11-25 10:01:41', '2026-11-25 15:33:08', 0, NULL, 'Present', '2026-11-25 05:01:41', '2026-11-25 10:33:08'),
(68, 74, 3, '2026-11-25', '2026-11-25 10:59:28', '2026-11-25 18:02:38', 0, NULL, 'Present', '2026-11-25 05:59:28', '2026-11-25 13:02:38'),
(69, 75, 3, '2026-11-25', '2026-11-25 11:01:15', '2026-11-25 18:08:40', 0, NULL, 'Present', '2026-11-25 06:01:15', '2026-11-25 13:08:40'),
(70, 76, 3, '2026-11-30', '2026-11-30 10:22:17', '2026-11-30 15:29:17', 0, NULL, 'Present', '2026-11-30 05:22:17', '2026-11-30 10:29:17');

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` int(11) NOT NULL,
  `organization_id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `manager_id` int(11) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `organization_id`, `name`, `description`, `manager_id`, `created_by`, `created_at`) VALUES
(3, 3, 'Software Development', 'CrawalBytes Development Team', 69, 69, '2026-10-30 05:21:09');

-- --------------------------------------------------------

--
-- Table structure for table `mobile_notifications`
--

CREATE TABLE `mobile_notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `type` varchar(50) DEFAULT NULL,
  `task_id` int(11) DEFAULT NULL,
  `is_read` tinyint(4) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `organization_id` int(11) DEFAULT NULL,
  `message` text NOT NULL,
  `type` varchar(50) DEFAULT 'info',
  `task_id` int(11) DEFAULT NULL,
  `read_status` enum('Unread','Read') DEFAULT 'Unread',
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `organization_id`, `message`, `type`, `task_id`, `read_status`, `is_read`, `created_at`) VALUES
(140, 70, 3, 'New task \'Make Youtube Video\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 05:27:12'),
(141, 70, 3, 'Task \'Make Youtube Video\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 05:27:12'),
(142, 70, 3, 'New task \'xyzzzzzzzzzzz\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 05:38:42'),
(143, 70, NULL, 'New message in task: Make Youtube Video', 'chat', NULL, 'Read', 1, '2026-10-30 06:38:34'),
(144, 70, NULL, 'New message in task: asdsa', 'chat', NULL, 'Read', 1, '2026-10-30 06:39:07'),
(145, 70, 3, 'New task \'sd\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 09:13:53'),
(146, 70, 3, 'Task \'sd\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 09:13:53'),
(147, 72, 3, 'New task \'test\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 09:15:06'),
(148, 72, 3, 'Task \'test\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 09:15:06'),
(149, 70, 3, 'New task \'sd\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 09:15:34'),
(150, 70, 3, 'Task \'sd\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 09:15:34'),
(151, 70, 3, 'New task \'sd\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 09:15:50'),
(152, 70, 3, 'Task \'sd\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 09:15:50'),
(153, 70, 3, 'Task \'test\' has been reassigned to you', 'info', NULL, 'Read', 1, '2026-10-30 09:22:54'),
(154, 72, 3, 'New task \'Test123\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 09:26:28'),
(155, 72, 3, 'Task \'Test123\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 09:26:28'),
(156, 72, 3, 'New task \'make a Banner\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-10-30 09:43:39'),
(157, 72, 3, 'Task \'make a Banner\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 09:43:39'),
(158, 71, NULL, 'New message in task: Test123', 'chat', NULL, 'Read', 1, '2026-10-30 10:04:56'),
(159, 72, NULL, 'New message in task: Test123', 'chat', NULL, 'Read', 1, '2026-10-30 10:04:56'),
(160, 72, 3, 'Task \'Test123\' has been completed by zain', 'info', NULL, 'Read', 1, '2026-10-30 10:06:11'),
(161, 73, 3, 'New task \'Check the designs and revision this design\' has been assigned to you', 'info', NULL, 'Unread', 0, '2026-10-30 10:10:52'),
(162, 71, NULL, 'New message in task: Test123', 'chat', NULL, 'Read', 1, '2026-10-30 10:46:42'),
(163, 72, NULL, 'New message in task: Test123', 'chat', NULL, 'Unread', 0, '2026-10-30 10:46:42'),
(164, 71, NULL, 'New message in task: Test123', 'chat', NULL, 'Read', 1, '2026-10-30 10:46:47'),
(165, 72, NULL, 'New message in task: Test123', 'chat', NULL, 'Unread', 0, '2026-10-30 10:46:47'),
(166, 73, 3, 'Task \'Check the designs and revision this design\' has been completed by taimoor', 'info', NULL, 'Unread', 0, '2026-10-30 10:52:36'),
(167, 73, 3, 'New task \'xyzzz\' has been assigned to you', 'info', NULL, 'Unread', 0, '2026-10-30 11:02:16'),
(168, 73, 3, 'Task \'xyzzz\' deadline is approaching in 1 day', 'info', NULL, 'Unread', 0, '2026-10-30 11:02:16'),
(169, 71, 3, 'Task \'xzxzz\' deadline is approaching in 1 day', 'info', NULL, 'Read', 1, '2026-10-30 11:09:55'),
(170, 73, 3, 'Task \'CONTENT PLAN\' has been reassigned to you', 'info', NULL, 'Unread', 0, '2026-10-30 11:28:34'),
(171, 72, 3, 'New task \'test\' has been assigned to you', 'info', NULL, 'Unread', 0, '2026-10-30 12:51:44'),
(172, 72, 3, 'New task \'Test\' has been assigned to you', 'info', NULL, 'Unread', 0, '2026-11-01 13:09:06'),
(173, 71, 3, 'New task \'Test\' has been assigned to you', 'info', NULL, 'Read', 1, '2026-11-01 14:03:43'),
(182, 75, 3, 'New task \'6 Graphics Post Nail studio\' has been assigned to you', 'task_assigned', 200, 'Read', 1, '2026-11-02 06:37:57'),
(183, 75, 3, 'Task \'6 Graphics Post Nail studio\' deadline is approaching in 0 day', 'deadline_reminder', 200, 'Read', 1, '2026-11-02 06:37:57'),
(187, 74, 3, 'New task \'educational reel-acne\' has been assigned to you', 'task_assigned', 204, 'Read', 1, '2026-11-02 10:40:07'),
(188, 74, 3, 'Task \'educational reel-acne\' deadline is approaching in 0 day', 'deadline_reminder', 204, 'Read', 1, '2026-11-02 10:40:07'),
(189, 74, 3, 'New task \'voive over reel\' has been assigned to you', 'task_assigned', 205, 'Read', 1, '2026-11-02 11:10:25'),
(190, 74, 3, 'Task \'voive over reel\' deadline is approaching in 0 day', 'deadline_reminder', 205, 'Read', 1, '2026-11-02 11:10:26'),
(197, 74, 3, 'New task \'Zirconium Crown: Video Ad Script\' has been assigned to you', 'task_assigned', 209, 'Read', 1, '2026-11-03 05:05:21'),
(198, 74, 3, 'Task \'Zirconium Crown: Video Ad Script\' deadline is approaching in 1 day', 'deadline_reminder', 209, 'Read', 1, '2026-11-03 05:05:21'),
(199, 75, 3, 'New task \'Teeth Whitening: Static Post\' has been assigned to you', 'task_assigned', 210, 'Read', 1, '2026-11-03 05:24:15'),
(200, 75, 3, 'Task \'Teeth Whitening: Static Post\' deadline is approaching in 0 day', 'deadline_reminder', 210, 'Read', 1, '2026-11-03 05:24:15'),
(203, 74, 3, 'New task \'Dr Umar facelit Educational Video\' has been assigned to you', 'task_assigned', 212, 'Read', 1, '2026-11-03 06:58:13'),
(204, 74, 3, 'Task \'Dr Umar facelit Educational Video\' deadline is approaching in 1 day', 'deadline_reminder', 212, 'Read', 1, '2026-11-03 06:58:13'),
(205, 74, 3, 'New task \'Dr Laraib Videos\' has been assigned to you', 'task_assigned', 213, 'Read', 1, '2026-11-03 06:59:42'),
(206, 74, 3, 'Task \'Dr Laraib Videos\' deadline is approaching in 0 day', 'deadline_reminder', 213, 'Read', 1, '2026-11-03 06:59:42'),
(207, 74, 3, 'New task \'carbon laser\' has been assigned to you', 'task_assigned', 214, 'Read', 1, '2026-11-03 07:14:44'),
(208, 74, 3, 'Task \'carbon laser\' deadline is approaching in 0 day', 'deadline_reminder', 214, 'Read', 1, '2026-11-03 07:14:44'),
(209, 75, 3, 'New task \'Create a Creative Ad Design for Azure\' has been assigned to you', 'task_assigned', 215, 'Read', 1, '2026-11-03 07:41:59'),
(210, 75, 3, 'Task \'Create a Creative Ad Design for Azure\' deadline is approaching in 0 day', 'deadline_reminder', 215, 'Read', 1, '2026-11-03 07:41:59'),
(211, 75, 3, 'New task \'Create Coming Soon Desing for Azure\' has been assigned to you', 'task_assigned', 216, 'Read', 1, '2026-11-03 08:28:59'),
(212, 75, 3, 'Task \'Create Coming Soon Desing for Azure\' deadline is approaching in 1 day', 'deadline_reminder', 216, 'Read', 1, '2026-11-03 08:28:59'),
(213, 74, 3, 'New task \'exosomes\' has been assigned to you', 'task_assigned', 217, 'Read', 1, '2026-11-03 09:53:14'),
(214, 74, 3, 'Task \'exosomes\' deadline is approaching in 1 day', 'deadline_reminder', 217, 'Read', 1, '2026-11-03 09:53:14'),
(215, 77, 3, 'New task \'2 Camp\' has been assigned to you', 'task_assigned', 218, 'Read', 1, '2026-11-03 11:15:20'),
(216, 77, 3, 'Task \'2 Camp\' deadline is approaching in 0 day', 'deadline_reminder', 218, 'Read', 1, '2026-11-03 11:15:20'),
(217, 77, 3, 'New task \'Update on all ads on different ads account\' has been assigned to you', 'task_assigned', 219, 'Read', 1, '2026-11-03 11:16:31'),
(218, 77, 3, 'Task \'Update on all ads on different ads account\' deadline is approaching in 0 day', 'deadline_reminder', 219, 'Read', 1, '2026-11-03 11:16:31'),
(219, 77, NULL, 'New message in task: 2 Camp', 'chat', NULL, 'Read', 1, '2026-11-03 11:25:21'),
(220, 75, 3, 'New task \'HMA Carousel- make changes in post\' has been assigned to you', 'task_assigned', 220, 'Read', 1, '2026-11-03 12:39:48'),
(221, 75, 3, 'Task \'HMA Carousel- make changes in post\' deadline is approaching in 0 day', 'deadline_reminder', 220, 'Read', 1, '2026-11-03 12:39:48'),
(222, 75, 3, 'New task \'make changes in carousel\' has been assigned to you', 'task_assigned', 221, 'Read', 1, '2026-11-03 12:47:21'),
(223, 75, 3, 'Task \'make changes in carousel\' deadline is approaching in 1 day', 'deadline_reminder', 221, 'Read', 1, '2026-11-03 12:47:21'),
(224, 77, 3, 'New task \'azure video ad\' has been assigned to you', 'task_assigned', 222, 'Read', 1, '2026-11-03 13:01:25'),
(225, 77, 3, 'Task \'azure video ad\' deadline is approaching in 1 day', 'deadline_reminder', 222, 'Read', 1, '2026-11-03 13:01:25'),
(226, 75, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 223, 'Read', 1, '2026-11-03 13:10:40'),
(227, 75, 3, 'Task \'reel covers\' deadline is approaching in 1 day', 'deadline_reminder', 223, 'Read', 1, '2026-11-03 13:10:40'),
(228, 77, 3, 'New task \'ad\' has been assigned to you', 'task_assigned', 224, 'Read', 1, '2026-11-04 04:42:52'),
(229, 77, 3, 'Task \'ad\' deadline is approaching in 0 day', 'deadline_reminder', 224, 'Read', 1, '2026-11-04 04:42:52'),
(230, 75, 3, 'New task \'Create One design for Dental Implant in English and One in Urdu\' has been assigned to you', 'task_assigned', 225, 'Read', 1, '2026-11-04 04:59:36'),
(231, 75, 3, 'Task \'Create One design for Dental Implant in English and One in Urdu\' deadline is approaching in 0 day', 'deadline_reminder', 225, 'Read', 1, '2026-11-04 04:59:36'),
(232, 74, 3, 'New task \'Create one video for Dental Implant and one video for Zirconium Crown.  Total - 2 Videos.\' has been assigned to you', 'task_assigned', 226, 'Read', 1, '2026-11-04 05:01:12'),
(233, 74, 3, 'Task \'Create one video for Dental Implant and one video for Zirconium Crown.  Total - 2 Videos.\' deadline is approaching in 1 day', 'deadline_reminder', 226, 'Read', 1, '2026-11-04 05:01:12'),
(234, 77, 3, 'New task \'ad audience update\' has been assigned to you', 'task_assigned', 227, 'Read', 1, '2026-11-04 05:26:44'),
(235, 77, 3, 'Task \'ad audience update\' deadline is approaching in 0 day', 'deadline_reminder', 227, 'Read', 1, '2026-11-04 05:26:44'),
(236, 79, 3, 'New task \'upload meet video\' has been assigned to you', 'task_assigned', 228, 'Unread', 0, '2026-11-04 05:30:04'),
(237, 79, 3, 'Task \'upload meet video\' deadline is approaching in 0 day', 'deadline_reminder', 228, 'Unread', 0, '2026-11-04 05:30:04'),
(238, 78, 3, 'New task \'check all projects proggress\' has been assigned to you', 'task_assigned', 229, 'Read', 1, '2026-11-04 05:31:21'),
(239, 78, 3, 'Task \'check all projects proggress\' deadline is approaching in 0 day', 'deadline_reminder', 229, 'Read', 1, '2026-11-04 05:31:21'),
(242, 69, NULL, 'New message in task: shedule interview', 'chat', NULL, 'Unread', 0, '2026-11-04 05:32:41'),
(243, 78, NULL, 'New message in task: shedule interview', 'chat', NULL, 'Read', 1, '2026-11-04 05:32:41'),
(244, 69, NULL, 'New message in task: check all projects proggress', 'chat', NULL, 'Unread', 0, '2026-11-04 05:32:56'),
(245, 78, NULL, 'New message in task: check all projects proggress', 'chat', NULL, 'Read', 1, '2026-11-04 05:32:56'),
(248, 79, 3, 'New task \'Highlights insta cover\' has been assigned to you', 'task_assigned', 232, 'Unread', 0, '2026-11-04 06:40:19'),
(249, 79, 3, 'Task \'Highlights insta cover\' deadline is approaching in 0 day', 'deadline_reminder', 232, 'Unread', 0, '2026-11-04 06:40:19'),
(250, 79, 3, 'New task \'Highlights cover\' has been assigned to you', 'task_assigned', 233, 'Unread', 0, '2026-11-04 06:40:52'),
(251, 79, 3, 'Task \'Highlights cover\' deadline is approaching in 0 day', 'deadline_reminder', 233, 'Unread', 0, '2026-11-04 06:40:52'),
(264, 75, 3, 'New task \'azure-posts\' has been assigned to you', 'task_assigned', 240, 'Read', 1, '2026-11-04 09:04:49'),
(265, 75, 3, 'Task \'azure-posts\' deadline is approaching in 1 day', 'deadline_reminder', 240, 'Read', 1, '2026-11-04 09:04:49'),
(268, 74, 3, 'New task \'trend reel\' has been assigned to you', 'task_assigned', 242, 'Read', 1, '2026-11-04 10:53:59'),
(269, 74, 3, 'Task \'trend reel\' deadline is approaching in 0 day', 'deadline_reminder', 242, 'Read', 1, '2026-11-04 10:53:59'),
(270, 74, 3, 'New task \'reel-trend\' has been assigned to you', 'task_assigned', 243, 'Read', 1, '2026-11-04 10:56:29'),
(271, 74, 3, 'Task \'reel-trend\' deadline is approaching in 0 day', 'deadline_reminder', 243, 'Read', 1, '2026-11-04 10:56:29'),
(274, 75, 3, 'New task \'highlight cover\' has been assigned to you', 'task_assigned', 245, 'Read', 1, '2026-11-04 12:38:22'),
(275, 75, 3, 'Task \'highlight cover\' deadline is approaching in 1 day', 'deadline_reminder', 245, 'Read', 1, '2026-11-04 12:38:22'),
(276, 75, 3, 'New task \'nails- changes\' has been assigned to you', 'task_assigned', 246, 'Read', 1, '2026-11-04 12:57:43'),
(277, 75, 3, 'Task \'nails- changes\' deadline is approaching in 1 day', 'deadline_reminder', 246, 'Read', 1, '2026-11-04 12:57:43'),
(278, 74, 3, 'New task \'Coming Soon For Skin Radiance\' has been assigned to you', 'task_assigned', 247, 'Read', 1, '2026-11-05 09:44:36'),
(279, 74, 3, 'Task \'Coming Soon For Skin Radiance\' deadline is approaching in 0 day', 'deadline_reminder', 247, 'Read', 1, '2026-11-05 09:44:36'),
(282, 77, 3, 'New task \'Create a Maketing Plan for Skin Radiance , Clestial , and Azure\' has been assigned to you', 'task_assigned', 249, 'Read', 1, '2026-11-05 12:26:38'),
(283, 77, 3, 'Task \'Create a Maketing Plan for Skin Radiance , Clestial , and Azure\' deadline is approaching in 1 day', 'deadline_reminder', 249, 'Read', 1, '2026-11-05 12:26:38'),
(284, 75, 3, 'New task \'HM Aesthetics\' has been assigned to you', 'task_assigned', 250, 'Read', 1, '2026-11-05 13:32:02'),
(285, 75, 3, 'Task \'HM Aesthetics\' deadline is approaching in 1 day', 'deadline_reminder', 250, 'Read', 1, '2026-11-05 13:32:02'),
(288, 74, 3, 'New task \'Team Trending Reels\' has been assigned to you', 'task_assigned', 252, 'Read', 1, '2026-11-06 05:54:16'),
(289, 74, 3, 'Task \'Team Trending Reels\' deadline is approaching in 0 day', 'deadline_reminder', 252, 'Read', 1, '2026-11-06 05:54:16'),
(290, 77, 3, 'New task \'ad\' has been assigned to you', 'task_assigned', 253, 'Read', 1, '2026-11-06 07:33:01'),
(291, 77, 3, 'Task \'ad\' deadline is approaching in 0 day', 'deadline_reminder', 253, 'Read', 1, '2026-11-06 07:33:01'),
(292, 77, 3, 'New task \'i8 clinic exsome female ad\' has been assigned to you', 'task_assigned', 254, 'Read', 1, '2026-11-06 07:46:10'),
(293, 77, 3, 'Task \'i8 clinic exsome female ad\' deadline is approaching in 0 day', 'deadline_reminder', 254, 'Read', 1, '2026-11-06 07:46:10'),
(294, 75, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 255, 'Read', 1, '2026-11-06 09:32:25'),
(295, 75, 3, 'Task \'reel cover\' deadline is approaching in 0 day', 'deadline_reminder', 255, 'Read', 1, '2026-11-06 09:32:25'),
(296, 77, 3, 'New task \'3 ads camp\' has been assigned to you', 'task_assigned', 256, 'Read', 1, '2026-11-06 09:49:33'),
(297, 77, 3, 'Task \'3 ads camp\' deadline is approaching in 0 day', 'deadline_reminder', 256, 'Read', 1, '2026-11-06 09:49:33'),
(298, 75, 3, 'New task \'Create 3 ads Design\' has been assigned to you', 'task_assigned', 257, 'Read', 1, '2026-11-06 09:56:24'),
(299, 75, 3, 'Task \'Create 3 ads Design\' deadline is approaching in 0 day', 'deadline_reminder', 257, 'Read', 1, '2026-11-06 09:56:24'),
(300, 75, 3, 'New task \'HM Aesthetics\' has been assigned to you', 'task_assigned', 258, 'Read', 1, '2026-11-06 11:18:24'),
(301, 75, 3, 'Task \'HM Aesthetics\' deadline is approaching in 0 day', 'deadline_reminder', 258, 'Read', 1, '2026-11-06 11:18:24'),
(302, 74, 3, 'Task \'HM Aesthetics\' has been reassigned to you', 'task_reassigned', 258, 'Read', 1, '2026-11-06 11:20:11'),
(303, 77, 3, 'New task \'nabile laser ad nd graphic\' has been assigned to you', 'task_assigned', 259, 'Read', 1, '2026-11-06 11:22:19'),
(304, 77, 3, 'Task \'nabile laser ad nd graphic\' deadline is approaching in 0 day', 'deadline_reminder', 259, 'Read', 1, '2026-11-06 11:22:19'),
(305, 74, 3, 'New task \'HM aesthetics  Create Videos\' has been assigned to you', 'task_assigned', 260, 'Read', 1, '2026-11-06 11:22:59'),
(306, 74, 3, 'Task \'HM aesthetics  Create Videos\' deadline is approaching in 0 day', 'deadline_reminder', 260, 'Read', 1, '2026-11-06 11:22:59'),
(307, 75, 3, 'New task \'Dr Nabila\' has been assigned to you', 'task_assigned', 261, 'Read', 1, '2026-11-06 11:25:09'),
(308, 75, 3, 'Task \'Dr Nabila\' deadline is approaching in 0 day', 'deadline_reminder', 261, 'Read', 1, '2026-11-06 11:25:09'),
(309, 75, 3, 'New task \'Laser Hair Removal Design\' has been assigned to you', 'task_assigned', 262, 'Read', 1, '2026-11-06 11:53:18'),
(310, 75, 3, 'Task \'Laser Hair Removal Design\' deadline is approaching in 0 day', 'deadline_reminder', 262, 'Read', 1, '2026-11-06 11:53:18'),
(311, 74, 3, 'New task \'Trend-reel\' has been assigned to you', 'task_assigned', 263, 'Read', 1, '2026-11-06 12:23:12'),
(312, 74, 3, 'Task \'Trend-reel\' deadline is approaching in 0 day', 'deadline_reminder', 263, 'Read', 1, '2026-11-06 12:23:12'),
(313, 74, 3, 'New task \'2 reels-trends\' has been assigned to you', 'task_assigned', 264, 'Read', 1, '2026-11-06 12:25:05'),
(314, 74, 3, 'Task \'2 reels-trends\' deadline is approaching in 0 day', 'deadline_reminder', 264, 'Read', 1, '2026-11-06 12:25:05'),
(315, 74, 3, 'New task \'procedure reels\' has been assigned to you', 'task_assigned', 265, 'Read', 1, '2026-11-06 12:52:55'),
(316, 74, 3, 'Task \'procedure reels\' deadline is approaching in 3 days', 'deadline_reminder', 265, 'Read', 1, '2026-11-06 12:52:55'),
(317, 75, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 266, 'Read', 1, '2026-11-06 13:03:00'),
(318, 75, 3, 'Task \'reel cover\' deadline is approaching in 3 days', 'deadline_reminder', 266, 'Read', 1, '2026-11-06 13:03:00'),
(325, 76, 3, 'New task \'SUNRISE - CONTENT PLAN\' has been assigned to you', 'task_assigned', 270, 'Unread', 0, '2026-11-09 05:41:46'),
(326, 76, 3, 'Task \'SUNRISE - CONTENT PLAN\' deadline is approaching in 0 day', 'deadline_reminder', 270, 'Unread', 0, '2026-11-09 05:41:46'),
(327, 76, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 271, 'Unread', 0, '2026-11-09 06:26:10'),
(328, 76, 3, 'Task \'reel covers\' deadline is approaching in 0 day', 'deadline_reminder', 271, 'Unread', 0, '2026-11-09 06:26:10'),
(330, 75, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 272, 'Read', 1, '2026-11-09 06:52:53'),
(331, 75, 3, 'Task \'reel covers\' deadline is approaching in 0 day', 'deadline_reminder', 272, 'Read', 1, '2026-11-09 06:52:53'),
(332, 75, 3, 'New task \'highlights cover\' has been assigned to you', 'task_assigned', 273, 'Read', 1, '2026-11-09 07:00:09'),
(333, 75, 3, 'Task \'highlights cover\' deadline is approaching in 0 day', 'deadline_reminder', 273, 'Read', 1, '2026-11-09 07:00:09'),
(338, 74, 3, 'New task \'Make a Video on Dr Essa laboratory\' has been assigned to you', 'task_assigned', 276, 'Read', 1, '2026-11-09 07:48:41'),
(339, 74, 3, 'Task \'Make a Video on Dr Essa laboratory\' deadline is approaching in 0 day', 'deadline_reminder', 276, 'Read', 1, '2026-11-09 07:48:41'),
(340, 74, 3, 'New task \'Dr Essa Video\' has been assigned to you', 'task_assigned', 277, 'Read', 1, '2026-11-09 07:58:31'),
(341, 74, 3, 'Task \'Dr Essa Video\' deadline is approaching in 0 day', 'deadline_reminder', 277, 'Read', 1, '2026-11-09 07:58:31'),
(342, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 278, 'Unread', 0, '2026-11-09 08:12:57'),
(343, 76, 3, 'Task \'post design\' deadline is approaching in 0 day', 'deadline_reminder', 278, 'Unread', 0, '2026-11-09 08:12:57'),
(344, 76, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 279, 'Unread', 0, '2026-11-09 08:30:23'),
(345, 76, 3, 'Task \'reel covers\' deadline is approaching in 0 day', 'deadline_reminder', 279, 'Unread', 0, '2026-11-09 08:30:23'),
(346, 76, 3, 'New task \'highlight covers\' has been assigned to you', 'task_assigned', 280, 'Unread', 0, '2026-11-09 08:31:27'),
(347, 76, 3, 'Task \'highlight covers\' deadline is approaching in 0 day', 'deadline_reminder', 280, 'Unread', 0, '2026-11-09 08:31:27'),
(348, 79, 3, 'New task \'new reels data\' has been assigned to you', 'task_assigned', 281, 'Unread', 0, '2026-11-09 08:42:28'),
(349, 79, 3, 'Task \'new reels data\' deadline is approaching in 1 day', 'deadline_reminder', 281, 'Unread', 0, '2026-11-09 08:42:28'),
(350, 77, 3, 'New task \'3 ads campaig\' has been assigned to you', 'task_assigned', 282, 'Read', 1, '2026-11-09 08:50:04'),
(351, 77, 3, 'Task \'3 ads campaig\' deadline is approaching in 0 day', 'deadline_reminder', 282, 'Read', 1, '2026-11-09 08:50:04'),
(352, 77, 3, 'New task \'new ads idea\' has been assigned to you', 'task_assigned', 283, 'Read', 1, '2026-11-09 08:50:52'),
(353, 77, 3, 'Task \'new ads idea\' deadline is approaching in 0 day', 'deadline_reminder', 283, 'Read', 1, '2026-11-09 08:50:52'),
(354, 76, 3, 'Task \'HMA Carousel- make changes in post\' has been reassigned to you', 'task_reassigned', 220, 'Unread', 0, '2026-11-09 08:51:23'),
(355, 77, 3, 'New task \'nabila 3 ads\' has been assigned to you', 'task_assigned', 284, 'Read', 1, '2026-11-09 08:52:10'),
(356, 77, 3, 'Task \'nabila 3 ads\' deadline is approaching in 0 day', 'deadline_reminder', 284, 'Read', 1, '2026-11-09 08:52:10'),
(357, 76, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 285, 'Unread', 0, '2026-11-09 09:00:55'),
(358, 76, 3, 'Task \'reel covers\' deadline is approaching in 1 day', 'deadline_reminder', 285, 'Unread', 0, '2026-11-09 09:00:55'),
(359, 76, 3, 'New task \'highlight covers\' has been assigned to you', 'task_assigned', 286, 'Unread', 0, '2026-11-09 09:09:53'),
(360, 76, 3, 'Task \'highlight covers\' deadline is approaching in 1 day', 'deadline_reminder', 286, 'Unread', 0, '2026-11-09 09:09:53'),
(361, 76, 3, 'New task \'reel cover- changes\' has been assigned to you', 'task_assigned', 287, 'Unread', 0, '2026-11-09 09:19:23'),
(362, 76, 3, 'Task \'reel cover- changes\' deadline is approaching in 1 day', 'deadline_reminder', 287, 'Unread', 0, '2026-11-09 09:19:23'),
(369, 74, 3, 'New task \'AI REELS for dental\' has been assigned to you', 'task_assigned', 292, 'Read', 1, '2026-11-09 10:06:40'),
(370, 74, 3, 'Task \'AI REELS for dental\' deadline is approaching in 2 days', 'deadline_reminder', 292, 'Read', 1, '2026-11-09 10:06:40'),
(371, 77, 3, 'New task \'glow deal ad\' has been assigned to you', 'task_assigned', 293, 'Read', 1, '2026-11-09 10:07:39'),
(372, 77, 3, 'Task \'glow deal ad\' deadline is approaching in 0 day', 'deadline_reminder', 293, 'Read', 1, '2026-11-09 10:07:39'),
(373, 75, 3, 'New task \'IV Drip\' has been assigned to you', 'task_assigned', 294, 'Read', 1, '2026-11-09 10:11:09'),
(374, 75, 3, 'Task \'IV Drip\' deadline is approaching in 0 day', 'deadline_reminder', 294, 'Read', 1, '2026-11-09 10:11:09'),
(377, 76, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 296, 'Unread', 0, '2026-11-09 11:15:17'),
(378, 76, 3, 'Task \'reel cover\' deadline is approaching in 1 day', 'deadline_reminder', 296, 'Unread', 0, '2026-11-09 11:15:17'),
(379, 76, 3, 'New task \'4,5 creative\' has been assigned to you', 'task_assigned', 297, 'Unread', 0, '2026-11-09 11:40:09'),
(380, 76, 3, 'Task \'4,5 creative\' deadline is approaching in 1 day', 'deadline_reminder', 297, 'Unread', 0, '2026-11-09 11:40:09'),
(381, 76, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 298, 'Unread', 0, '2026-11-09 11:41:46'),
(382, 76, 3, 'Task \'reel covers\' deadline is approaching in 1 day', 'deadline_reminder', 298, 'Unread', 0, '2026-11-09 11:41:46'),
(385, 74, 3, 'New task \'Carbon Laser treatment - Video\' has been assigned to you', 'task_assigned', 300, 'Read', 1, '2026-11-10 04:50:09'),
(386, 74, 3, 'Task \'Carbon Laser treatment - Video\' deadline is approaching in 0 day', 'deadline_reminder', 300, 'Read', 1, '2026-11-10 04:50:09'),
(387, 75, 3, 'New task \'IV Drip Therapy for Glowing Skin\' has been assigned to you', 'task_assigned', 301, 'Read', 1, '2026-11-10 05:39:14'),
(388, 75, 3, 'Task \'IV Drip Therapy for Glowing Skin\' deadline is approaching in 0 day', 'deadline_reminder', 301, 'Read', 1, '2026-11-10 05:39:14'),
(389, 78, 3, 'New task \'GMB post\' has been assigned to you', 'task_assigned', 302, 'Unread', 0, '2026-11-10 06:15:28'),
(390, 78, 3, 'Task \'GMB post\' deadline is approaching in 0 day', 'deadline_reminder', 302, 'Unread', 0, '2026-11-10 06:15:28'),
(391, 79, 3, 'New task \'Tiktok posts\' has been assigned to you', 'task_assigned', 303, 'Unread', 0, '2026-11-10 06:16:28'),
(392, 79, 3, 'Task \'Tiktok posts\' deadline is approaching in 0 day', 'deadline_reminder', 303, 'Unread', 0, '2026-11-10 06:16:28'),
(393, 79, 3, 'New task \'content calender\' has been assigned to you', 'task_assigned', 304, 'Unread', 0, '2026-11-10 07:12:25'),
(394, 79, 3, 'Task \'content calender\' deadline is approaching in 1 day', 'deadline_reminder', 304, 'Unread', 0, '2026-11-10 07:12:25'),
(395, 76, 3, 'New task \'post\' has been assigned to you', 'task_assigned', 305, 'Unread', 0, '2026-11-10 09:11:50'),
(396, 76, 3, 'Task \'post\' deadline is approaching in 0 day', 'deadline_reminder', 305, 'Unread', 0, '2026-11-10 09:11:50'),
(397, 76, 3, 'New task \'carousel\' has been assigned to you', 'task_assigned', 306, 'Unread', 0, '2026-11-10 09:12:53'),
(398, 76, 3, 'Task \'carousel\' deadline is approaching in 0 day', 'deadline_reminder', 306, 'Unread', 0, '2026-11-10 09:12:53'),
(399, 74, 3, 'New task \'AI generated video\' has been assigned to you', 'task_assigned', 307, 'Read', 1, '2026-11-10 09:18:13'),
(400, 74, 3, 'Task \'AI generated video\' deadline is approaching in 1 day', 'deadline_reminder', 307, 'Read', 1, '2026-11-10 09:18:13'),
(401, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 308, 'Unread', 0, '2026-11-10 09:19:07'),
(402, 76, 3, 'Task \'post design\' deadline is approaching in 1 day', 'deadline_reminder', 308, 'Unread', 0, '2026-11-10 09:19:07'),
(403, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 309, 'Unread', 0, '2026-11-10 09:20:03'),
(404, 76, 3, 'Task \'post design\' deadline is approaching in 0 day', 'deadline_reminder', 309, 'Unread', 0, '2026-11-10 09:20:03'),
(405, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 310, 'Unread', 0, '2026-11-10 09:21:04'),
(406, 76, 3, 'Task \'post design\' deadline is approaching in 0 day', 'deadline_reminder', 310, 'Unread', 0, '2026-11-10 09:21:04'),
(407, 74, 3, 'New task \'Create a Video on Skin Radiance\' has been assigned to you', 'task_assigned', 311, 'Read', 1, '2026-11-10 09:21:42'),
(408, 74, 3, 'Task \'Create a Video on Skin Radiance\' deadline is approaching in 1 day', 'deadline_reminder', 311, 'Read', 1, '2026-11-10 09:21:42'),
(409, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 312, 'Unread', 0, '2026-11-10 09:21:47'),
(410, 76, 3, 'Task \'post design\' deadline is approaching in 1 day', 'deadline_reminder', 312, 'Unread', 0, '2026-11-10 09:21:47'),
(411, 74, 3, 'New task \'ai generated reel\' has been assigned to you', 'task_assigned', 313, 'Read', 1, '2026-11-10 09:22:37'),
(412, 74, 3, 'Task \'ai generated reel\' deadline is approaching in 0 day', 'deadline_reminder', 313, 'Read', 1, '2026-11-10 09:22:37'),
(413, 74, 3, 'New task \'IV Glow Drip Video - Celestial\' has been assigned to you', 'task_assigned', 314, 'Read', 1, '2026-11-10 09:33:49'),
(414, 74, 3, 'Task \'IV Glow Drip Video - Celestial\' deadline is approaching in 0 day', 'deadline_reminder', 314, 'Read', 1, '2026-11-10 09:33:49'),
(415, 75, 3, 'New task \'Make any design just make it for hiring female aesthetician and receptionist\' has been assigned to you', 'task_assigned', 315, 'Read', 1, '2026-11-10 10:16:04'),
(416, 75, 3, 'Task \'Make any design just make it for hiring female aesthetician and receptionist\' deadline is approaching in 1 day', 'deadline_reminder', 315, 'Read', 1, '2026-11-10 10:16:04'),
(417, 76, 3, 'New task \'REEL COVERS\' has been assigned to you', 'task_assigned', 316, 'Unread', 0, '2026-11-10 12:26:45'),
(418, 76, 3, 'Task \'REEL COVERS\' deadline is approaching in 1 day', 'deadline_reminder', 316, 'Unread', 0, '2026-11-10 12:26:45'),
(419, 76, 3, 'New task \'HIGHLIGHT COVERS\' has been assigned to you', 'task_assigned', 317, 'Unread', 0, '2026-11-10 12:27:31'),
(420, 76, 3, 'Task \'HIGHLIGHT COVERS\' deadline is approaching in 1 day', 'deadline_reminder', 317, 'Unread', 0, '2026-11-10 12:27:31'),
(421, 74, 3, 'New task \'REELS\' has been assigned to you', 'task_assigned', 318, 'Read', 1, '2026-11-10 12:30:28'),
(422, 74, 3, 'Task \'REELS\' deadline is approaching in 1 day', 'deadline_reminder', 318, 'Read', 1, '2026-11-10 12:30:28'),
(423, 75, 3, 'New task \'Welcome post on azure Dr Mahnoor Khan  MBBS RMP CHPE DHPE MHPE, Advanced Certificate in Aesthetics Canadian Centre Karachi.\' has been assigned to you', 'task_assigned', 319, 'Read', 1, '2026-11-10 12:43:47'),
(424, 75, 3, 'Task \'Welcome post on azure Dr Mahnoor Khan  MBBS RMP CHPE DHPE MHPE, Advanced Certificate in Aesthetics Canadian Centre Karachi.\' deadline is approaching in 1 day', 'deadline_reminder', 319, 'Read', 1, '2026-11-10 12:43:47'),
(425, 74, 3, 'New task \'Create a Regal Dental Clinic Videos\' has been assigned to you', 'task_assigned', 320, 'Unread', 0, '2026-11-11 06:16:39'),
(426, 74, 3, 'Task \'Create a Regal Dental Clinic Videos\' deadline is approaching in 0 day', 'deadline_reminder', 320, 'Unread', 0, '2026-11-11 06:16:39'),
(427, 75, 3, 'New task \'DESIGN CHANGE\' has been assigned to you', 'task_assigned', 321, 'Read', 1, '2026-11-11 10:09:56'),
(428, 75, 3, 'Task \'DESIGN CHANGE\' deadline is approaching in 0 day', 'deadline_reminder', 321, 'Read', 1, '2026-11-11 10:09:56'),
(429, 76, 3, 'New task \'Create a Highlists Covers For Hm\' has been assigned to you', 'task_assigned', 322, 'Unread', 0, '2026-11-11 10:14:02'),
(430, 76, 3, 'Task \'Create a Highlists Covers For Hm\' deadline is approaching in 0 day', 'deadline_reminder', 322, 'Unread', 0, '2026-11-11 10:14:02'),
(431, 74, 3, 'New task \'AI VIDEOS\' has been assigned to you', 'task_assigned', 323, 'Unread', 0, '2026-11-11 11:30:36'),
(432, 74, 3, 'Task \'AI VIDEOS\' deadline is approaching in 1 day', 'deadline_reminder', 323, 'Unread', 0, '2026-11-11 11:30:36'),
(433, 70, NULL, 'New message in task: Design Post 11 to 16 in Regal Dental Clinic', 'chat', NULL, 'Read', 1, '2026-11-11 12:24:10'),
(434, 75, 3, 'New task \'post\' has been assigned to you', 'task_assigned', 324, 'Read', 1, '2026-11-11 12:25:06'),
(435, 75, 3, 'Task \'post\' deadline is approaching in 0 day', 'deadline_reminder', 324, 'Read', 1, '2026-11-11 12:25:06'),
(436, 75, 3, 'New task \'2 post\' has been assigned to you', 'task_assigned', 325, 'Read', 1, '2026-11-11 12:34:00'),
(437, 75, 3, 'Task \'2 post\' deadline is approaching in 1 day', 'deadline_reminder', 325, 'Read', 1, '2026-11-11 12:34:00'),
(438, 76, 3, 'New task \'3 post design\' has been assigned to you', 'task_assigned', 326, 'Unread', 0, '2026-11-11 13:01:31'),
(439, 76, 3, 'Task \'3 post design\' deadline is approaching in 1 day', 'deadline_reminder', 326, 'Unread', 0, '2026-11-11 13:01:31'),
(442, 74, 3, 'New task \'Skin Radiance Clinic Sialkot, Meta Ray-Ban Style Reel\' has been assigned to you', 'task_assigned', 328, 'Unread', 0, '2026-11-12 09:33:57'),
(443, 74, 3, 'Task \'Skin Radiance Clinic Sialkot, Meta Ray-Ban Style Reel\' deadline is approaching in 0 day', 'deadline_reminder', 328, 'Unread', 0, '2026-11-12 09:33:57'),
(444, 74, 3, 'New task \'Create a Video on Skin Radiance\' has been assigned to you', 'task_assigned', 329, 'Unread', 0, '2026-11-12 11:44:12'),
(445, 74, 3, 'Task \'Create a Video on Skin Radiance\' deadline is approaching in 0 day', 'deadline_reminder', 329, 'Unread', 0, '2026-11-12 11:44:12'),
(446, 74, 3, 'New task \'Create a regal Dental Clinic Video\' has been assigned to you', 'task_assigned', 330, 'Unread', 0, '2026-11-12 11:48:17'),
(447, 74, 3, 'Task \'Create a regal Dental Clinic Video\' deadline is approaching in 0 day', 'deadline_reminder', 330, 'Unread', 0, '2026-11-12 11:48:17'),
(454, 74, 3, 'New task \'Create a VIdeo on Azure\' has been assigned to you', 'task_assigned', 334, 'Unread', 0, '2026-11-12 12:12:24'),
(455, 74, 3, 'Task \'Create a VIdeo on Azure\' deadline is approaching in 1 day', 'deadline_reminder', 334, 'Unread', 0, '2026-11-12 12:12:24'),
(456, 74, 3, 'New task \'Create a VIdeo on Azure\' has been assigned to you', 'task_assigned', 335, 'Unread', 0, '2026-11-12 12:14:16'),
(457, 74, 3, 'Task \'Create a VIdeo on Azure\' deadline is approaching in 1 day', 'deadline_reminder', 335, 'Unread', 0, '2026-11-12 12:14:16'),
(460, 74, 3, 'New task \'Create a Clestial Rediance Video\' has been assigned to you', 'task_assigned', 337, 'Unread', 0, '2026-11-12 12:37:43'),
(461, 74, 3, 'Task \'Create a Clestial Rediance Video\' deadline is approaching in 1 day', 'deadline_reminder', 337, 'Unread', 0, '2026-11-12 12:37:43'),
(462, 76, 3, 'New task \'Create 3 post of Sunrise 13 November\' has been assigned to you', 'task_assigned', 338, 'Unread', 0, '2026-11-13 05:37:46'),
(463, 76, 3, 'Task \'Create 3 post of Sunrise 13 November\' deadline is approaching in 0 day', 'deadline_reminder', 338, 'Unread', 0, '2026-11-13 05:37:46'),
(464, 76, 3, 'New task \'Lip Filler Design\' has been assigned to you', 'task_assigned', 339, 'Unread', 0, '2026-11-13 06:17:39'),
(465, 76, 3, 'Task \'Lip Filler Design\' deadline is approaching in 0 day', 'deadline_reminder', 339, 'Unread', 0, '2026-11-13 06:17:39'),
(466, 76, 3, 'New task \'2 post designs\' has been assigned to you', 'task_assigned', 340, 'Unread', 0, '2026-11-13 06:29:52'),
(467, 76, 3, 'Task \'2 post designs\' deadline is approaching in 0 day', 'deadline_reminder', 340, 'Unread', 0, '2026-11-13 06:29:52'),
(468, 76, 3, 'New task \'3 post designs\' has been assigned to you', 'task_assigned', 341, 'Unread', 0, '2026-11-13 06:31:33'),
(469, 76, 3, 'Task \'3 post designs\' deadline is approaching in 0 day', 'deadline_reminder', 341, 'Unread', 0, '2026-11-13 06:31:33'),
(472, 76, 3, 'New task \'Jawline Thread Lift - Azure\' has been assigned to you', 'task_assigned', 343, 'Unread', 0, '2026-11-13 07:12:57'),
(473, 76, 3, 'Task \'Jawline Thread Lift - Azure\' deadline is approaching in 0 day', 'deadline_reminder', 343, 'Unread', 0, '2026-11-13 07:12:57'),
(476, 75, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 345, 'Read', 1, '2026-11-13 07:35:27'),
(477, 75, 3, 'Task \'reel cover\' deadline is approaching in 0 day', 'deadline_reminder', 345, 'Read', 1, '2026-11-13 07:35:27'),
(478, 74, 3, 'New task \'Creata a regal Dental clinic video 13 nov\' has been assigned to you', 'task_assigned', 346, 'Unread', 0, '2026-11-13 07:36:20'),
(479, 74, 3, 'Task \'Creata a regal Dental clinic video 13 nov\' deadline is approaching in 0 day', 'deadline_reminder', 346, 'Unread', 0, '2026-11-13 07:36:20'),
(484, 76, 3, 'New task \'Hydrafacial Before and afer\' has been assigned to you', 'task_assigned', 349, 'Unread', 0, '2026-11-13 08:11:22'),
(485, 76, 3, 'Task \'Hydrafacial Before and afer\' deadline is approaching in 0 day', 'deadline_reminder', 349, 'Unread', 0, '2026-11-13 08:11:22'),
(486, 76, 3, 'New task \'Create a Design For sunrise\' has been assigned to you', 'task_assigned', 350, 'Unread', 0, '2026-11-13 08:16:56'),
(487, 76, 3, 'Task \'Create a Design For sunrise\' deadline is approaching in 0 day', 'deadline_reminder', 350, 'Unread', 0, '2026-11-13 08:16:56'),
(488, 75, 3, 'New task \'Make an post of 20% off on all dental procedures till 30 November\' has been assigned to you', 'task_assigned', 351, 'Read', 1, '2026-11-13 08:22:36'),
(489, 75, 3, 'Task \'Make an post of 20% off on all dental procedures till 30 November\' deadline is approaching in 0 day', 'deadline_reminder', 351, 'Read', 1, '2026-11-13 08:22:36'),
(490, 75, 3, 'New task \'Create post for Dr Ruqkya same to same with dr mahnoor\' has been assigned to you', 'task_assigned', 352, 'Read', 1, '2026-11-13 08:32:14'),
(491, 75, 3, 'Task \'Create post for Dr Ruqkya same to same with dr mahnoor\' deadline is approaching in 0 day', 'deadline_reminder', 352, 'Read', 1, '2026-11-13 08:32:14'),
(492, 76, 3, 'New task \'trend post\' has been assigned to you', 'task_assigned', 353, 'Unread', 0, '2026-11-13 09:02:15'),
(493, 76, 3, 'Task \'trend post\' deadline is approaching in 0 day', 'deadline_reminder', 353, 'Unread', 0, '2026-11-13 09:02:15'),
(494, 76, 3, 'New task \'Crow Feet - Botox\' has been assigned to you', 'task_assigned', 354, 'Unread', 0, '2026-11-13 09:57:03'),
(495, 76, 3, 'Task \'Crow Feet - Botox\' deadline is approaching in 0 day', 'deadline_reminder', 354, 'Unread', 0, '2026-11-13 09:57:03'),
(496, 74, 3, 'New task \'EDIT TREND REEL\' has been assigned to you', 'task_assigned', 355, 'Unread', 0, '2026-11-13 10:37:27'),
(497, 74, 3, 'Task \'EDIT TREND REEL\' deadline is approaching in 0 day', 'deadline_reminder', 355, 'Unread', 0, '2026-11-13 10:37:27'),
(498, 76, 3, 'New task \'2 post design left\' has been assigned to you', 'task_assigned', 356, 'Unread', 0, '2026-11-13 13:03:09'),
(499, 76, 3, 'Task \'2 post design left\' deadline is approaching in 0 day', 'deadline_reminder', 356, 'Unread', 0, '2026-11-13 13:03:09'),
(506, 82, 4, 'New task \'Creaet Youtube Video\' has been assigned to you', 'task_assigned', 360, 'Unread', 0, '2026-11-14 13:32:39'),
(507, 82, 4, 'Task \'Creaet Youtube Video\' deadline is approaching in 0 day', 'deadline_reminder', 360, 'Unread', 0, '2026-11-14 13:32:39'),
(508, 83, 4, 'New task \'Create a webiste\' has been assigned to you', 'task_assigned', 361, 'Unread', 0, '2026-11-14 13:34:14'),
(509, 83, 4, 'Task \'Create a webiste\' deadline is approaching in 0 day', 'deadline_reminder', 361, 'Unread', 0, '2026-11-14 13:34:14'),
(510, 84, 4, 'New task \'Creaett a android app\' has been assigned to you', 'task_assigned', 362, 'Unread', 0, '2026-11-14 13:37:00'),
(511, 84, 4, 'Task \'Creaett a android app\' deadline is approaching in 1 day', 'deadline_reminder', 362, 'Unread', 0, '2026-11-14 13:37:00'),
(512, 84, 4, 'New task \'ticket create website\' has been assigned to you', 'task_assigned', 363, 'Unread', 0, '2026-11-14 13:40:20'),
(513, 76, 3, 'New task \'Create a Desgin For Sunrise 16 nov\' has been assigned to you', 'task_assigned', 364, 'Unread', 0, '2026-11-16 05:06:44'),
(514, 76, 3, 'Task \'Create a Desgin For Sunrise 16 nov\' deadline is approaching in 0 day', 'deadline_reminder', 364, 'Unread', 0, '2026-11-16 05:06:44'),
(519, 76, 3, 'New task \'Create a Post Design of Dr Nabila\' has been assigned to you', 'task_assigned', 367, 'Unread', 0, '2026-11-16 05:48:25'),
(520, 76, 3, 'Task \'Create a Post Design of Dr Nabila\' deadline is approaching in 0 day', 'deadline_reminder', 367, 'Unread', 0, '2026-11-16 05:48:25'),
(521, 76, 3, 'New task \'Design for  dr sufyan\' has been assigned to you', 'task_assigned', 368, 'Unread', 0, '2026-11-16 06:47:23'),
(522, 76, 3, 'Task \'Design for  dr sufyan\' deadline is approaching in 0 day', 'deadline_reminder', 368, 'Unread', 0, '2026-11-16 06:47:23'),
(523, 75, 3, 'New task \'16 Nov Zirconium Crown Designs\' has been assigned to you', 'task_assigned', 369, 'Read', 1, '2026-11-16 06:56:24'),
(524, 75, 3, 'Task \'16 Nov Zirconium Crown Designs\' deadline is approaching in 1 day', 'deadline_reminder', 369, 'Read', 1, '2026-11-16 06:56:24'),
(525, 74, 3, 'New task \'16 Nov Crown Prep and Crown befor\' has been assigned to you', 'task_assigned', 370, 'Unread', 0, '2026-11-16 07:00:08'),
(526, 74, 3, 'Task \'16 Nov Crown Prep and Crown befor\' deadline is approaching in 1 day', 'deadline_reminder', 370, 'Unread', 0, '2026-11-16 07:00:08'),
(527, 75, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 371, 'Read', 1, '2026-11-16 07:29:29'),
(528, 75, 3, 'Task \'reel cover\' deadline is approaching in 0 day', 'deadline_reminder', 371, 'Read', 1, '2026-11-16 07:29:29'),
(529, 76, 3, 'New task \'Creata Post of Dr Nabila\' has been assigned to you', 'task_assigned', 372, 'Unread', 0, '2026-11-16 07:51:49'),
(530, 76, 3, 'Task \'Creata Post of Dr Nabila\' deadline is approaching in 0 day', 'deadline_reminder', 372, 'Unread', 0, '2026-11-16 07:51:49'),
(531, 76, 3, 'New task \'Creata Post of Dr Nabila 16 Nov\' has been assigned to you', 'task_assigned', 373, 'Unread', 0, '2026-11-16 07:52:35'),
(532, 76, 3, 'Task \'Creata Post of Dr Nabila 16 Nov\' deadline is approaching in 1 day', 'deadline_reminder', 373, 'Unread', 0, '2026-11-16 07:52:35'),
(533, 76, 3, 'New task \'Creata Post of Dr Nabila 16 Nov ...\' has been assigned to you', 'task_assigned', 374, 'Unread', 0, '2026-11-16 07:53:13'),
(534, 76, 3, 'Task \'Creata Post of Dr Nabila 16 Nov ...\' deadline is approaching in 1 day', 'deadline_reminder', 374, 'Unread', 0, '2026-11-16 07:53:13'),
(535, 76, 3, 'New task \'Creata Post of Dr Nabila ..... 16 Nov.\' has been assigned to you', 'task_assigned', 375, 'Unread', 0, '2026-11-16 07:53:59'),
(536, 76, 3, 'Task \'Creata Post of Dr Nabila ..... 16 Nov.\' deadline is approaching in 0 day', 'deadline_reminder', 375, 'Unread', 0, '2026-11-16 07:53:59'),
(537, 76, 3, 'New task \'16 Nov Create a Hma post\' has been assigned to you', 'task_assigned', 376, 'Unread', 0, '2026-11-16 07:58:56'),
(538, 76, 3, 'Task \'16 Nov Create a Hma post\' deadline is approaching in 0 day', 'deadline_reminder', 376, 'Unread', 0, '2026-11-16 07:58:56'),
(539, 76, 3, 'New task \'Create Design for hma\' has been assigned to you', 'task_assigned', 377, 'Unread', 0, '2026-11-16 08:00:12'),
(540, 76, 3, 'Task \'Create Design for hma\' deadline is approaching in 0 day', 'deadline_reminder', 377, 'Unread', 0, '2026-11-16 08:00:12'),
(541, 76, 3, 'New task \'Create a Post for Hma\' has been assigned to you', 'task_assigned', 378, 'Unread', 0, '2026-11-16 08:01:25'),
(542, 76, 3, 'Task \'Create a Post for Hma\' deadline is approaching in 1 day', 'deadline_reminder', 378, 'Unread', 0, '2026-11-16 08:01:25'),
(543, 75, 3, 'New task \'Create Veeners Post Befor and After 16 November\' has been assigned to you', 'task_assigned', 379, 'Read', 1, '2026-11-16 08:37:50'),
(544, 75, 3, 'Task \'Create Veeners Post Befor and After 16 November\' deadline is approaching in 0 day', 'deadline_reminder', 379, 'Read', 1, '2026-11-16 08:37:50'),
(545, 75, 3, 'New task \'Create a upper arch Rehabilition task\' has been assigned to you', 'task_assigned', 380, 'Read', 1, '2026-11-16 08:39:21'),
(546, 75, 3, 'Task \'Create a upper arch Rehabilition task\' deadline is approaching in 1 day', 'deadline_reminder', 380, 'Read', 1, '2026-11-16 08:39:21'),
(547, 74, 3, 'New task \'REEL CHANGES\' has been assigned to you', 'task_assigned', 381, 'Unread', 0, '2026-11-16 08:42:29'),
(548, 74, 3, 'Task \'REEL CHANGES\' deadline is approaching in 0 day', 'deadline_reminder', 381, 'Unread', 0, '2026-11-16 08:42:29'),
(549, 74, 3, 'New task \'Coming soon reel\' has been assigned to you', 'task_assigned', 382, 'Unread', 0, '2026-11-16 09:07:23'),
(550, 74, 3, 'Task \'Coming soon reel\' deadline is approaching in 0 day', 'deadline_reminder', 382, 'Unread', 0, '2026-11-16 09:07:23'),
(551, 76, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 383, 'Unread', 0, '2026-11-16 10:14:54'),
(552, 76, 3, 'Task \'reel covers\' deadline is approaching in 0 day', 'deadline_reminder', 383, 'Unread', 0, '2026-11-16 10:14:54'),
(553, 74, 3, 'New task \'IV drip reel\' has been assigned to you', 'task_assigned', 384, 'Unread', 0, '2026-11-16 10:18:55'),
(554, 74, 3, 'Task \'IV drip reel\' deadline is approaching in 0 day', 'deadline_reminder', 384, 'Unread', 0, '2026-11-16 10:18:55'),
(555, 74, 3, 'New task \'scar subsicion reel\' has been assigned to you', 'task_assigned', 385, 'Unread', 0, '2026-11-16 10:32:54'),
(556, 74, 3, 'Task \'scar subsicion reel\' deadline is approaching in 1 day', 'deadline_reminder', 385, 'Unread', 0, '2026-11-16 10:32:54'),
(557, 76, 3, 'New task \'REEL COVER\' has been assigned to you', 'task_assigned', 386, 'Unread', 0, '2026-11-16 11:01:47'),
(558, 76, 3, 'Task \'REEL COVER\' deadline is approaching in 1 day', 'deadline_reminder', 386, 'Unread', 0, '2026-11-16 11:01:47'),
(559, 75, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 387, 'Read', 1, '2026-11-16 12:15:47'),
(560, 75, 3, 'Task \'post design\' deadline is approaching in 1 day', 'deadline_reminder', 387, 'Read', 1, '2026-11-16 12:15:47'),
(563, 74, 3, 'New task \'AI VIDEOS\' has been assigned to you', 'task_assigned', 389, 'Unread', 0, '2026-11-16 12:27:41'),
(564, 74, 3, 'Task \'AI VIDEOS\' deadline is approaching in 1 day', 'deadline_reminder', 389, 'Unread', 0, '2026-11-16 12:27:41'),
(565, 74, 3, 'New task \'Video for Regal Dental\' has been assigned to you', 'task_assigned', 390, 'Unread', 0, '2026-11-16 12:31:02'),
(566, 74, 3, 'Task \'Video for Regal Dental\' deadline is approaching in 1 day', 'deadline_reminder', 390, 'Unread', 0, '2026-11-16 12:31:02'),
(567, 76, 3, 'New task \'Carousel For Regal Dental Clinic Ad\' has been assigned to you', 'task_assigned', 391, 'Unread', 0, '2026-11-16 12:34:48'),
(568, 76, 3, 'Task \'Carousel For Regal Dental Clinic Ad\' deadline is approaching in 1 day', 'deadline_reminder', 391, 'Unread', 0, '2026-11-16 12:34:48'),
(569, 74, 3, 'New task \'smile makeover reel\' has been assigned to you', 'task_assigned', 392, 'Unread', 0, '2026-11-16 12:40:37'),
(570, 74, 3, 'Task \'smile makeover reel\' deadline is approaching in 1 day', 'deadline_reminder', 392, 'Unread', 0, '2026-11-16 12:40:37'),
(571, 74, 3, 'New task \'AI REELS\' has been assigned to you', 'task_assigned', 393, 'Unread', 0, '2026-11-16 12:41:28'),
(572, 74, 3, 'Task \'AI REELS\' deadline is approaching in 2 days', 'deadline_reminder', 393, 'Unread', 0, '2026-11-16 12:41:28'),
(573, 74, 3, 'New task \'SALON REELS\' has been assigned to you', 'task_assigned', 394, 'Unread', 0, '2026-11-16 12:51:11'),
(574, 74, 3, 'Task \'SALON REELS\' deadline is approaching in 1 day', 'deadline_reminder', 394, 'Unread', 0, '2026-11-16 12:51:11'),
(575, 75, 3, 'New task \'Static Image Post for Regal Dental\' has been assigned to you', 'task_assigned', 395, 'Read', 1, '2026-11-16 12:52:22'),
(576, 75, 3, 'Task \'Static Image Post for Regal Dental\' deadline is approaching in 1 day', 'deadline_reminder', 395, 'Read', 1, '2026-11-16 12:52:22'),
(577, 74, 3, 'New task \'BOOK YOUR APPOINTMENT  NAIL THERAPY STUDIO\' has been assigned to you', 'task_assigned', 396, 'Unread', 0, '2026-11-17 05:19:06'),
(578, 74, 3, 'Task \'BOOK YOUR APPOINTMENT  NAIL THERAPY STUDIO\' deadline is approaching in 0 day', 'deadline_reminder', 396, 'Unread', 0, '2026-11-17 05:19:06'),
(581, 75, 3, 'New task \'Scaliing and Pollishing For Regal Dental Clinic\' has been assigned to you', 'task_assigned', 398, 'Read', 1, '2026-11-17 05:21:59'),
(582, 75, 3, 'Task \'Scaliing and Pollishing For Regal Dental Clinic\' deadline is approaching in 1 day', 'deadline_reminder', 398, 'Read', 1, '2026-11-17 05:21:59'),
(583, 75, 3, 'New task \'Static Post For Azure\' has been assigned to you', 'task_assigned', 399, 'Read', 1, '2026-11-17 05:56:02'),
(584, 75, 3, 'Task \'Static Post For Azure\' deadline is approaching in 0 day', 'deadline_reminder', 399, 'Read', 1, '2026-11-17 05:56:02'),
(585, 76, 3, 'New task \'post\' has been assigned to you', 'task_assigned', 400, 'Unread', 0, '2026-11-17 08:31:39'),
(586, 76, 3, 'Task \'post\' deadline is approaching in 1 day', 'deadline_reminder', 400, 'Unread', 0, '2026-11-17 08:31:39'),
(587, 76, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 401, 'Unread', 0, '2026-11-17 08:33:22'),
(588, 76, 3, 'Task \'reel cover\' deadline is approaching in 1 day', 'deadline_reminder', 401, 'Unread', 0, '2026-11-17 08:33:22'),
(589, 76, 3, 'New task \'2 carousal\' has been assigned to you', 'task_assigned', 402, 'Unread', 0, '2026-11-17 08:54:03'),
(590, 76, 3, 'Task \'2 carousal\' deadline is approaching in 2 days', 'deadline_reminder', 402, 'Unread', 0, '2026-11-17 08:54:03'),
(591, 75, 3, 'New task \'Create a Desing for braces for regal dental clinic\' has been assigned to you', 'task_assigned', 403, 'Read', 1, '2026-11-17 08:54:15'),
(592, 75, 3, 'Task \'Create a Desing for braces for regal dental clinic\' deadline is approaching in 0 day', 'deadline_reminder', 403, 'Read', 1, '2026-11-17 08:54:15'),
(593, 75, 3, 'New task \'Dental Implant Design for Regal Dental Clinic\' has been assigned to you', 'task_assigned', 404, 'Read', 1, '2026-11-17 08:56:02'),
(594, 75, 3, 'Task \'Dental Implant Design for Regal Dental Clinic\' deadline is approaching in 1 day', 'deadline_reminder', 404, 'Read', 1, '2026-11-17 08:56:02'),
(595, 79, 3, 'New task \'carousal for my project\' has been assigned to you', 'task_assigned', 405, 'Unread', 0, '2026-11-17 09:44:25'),
(596, 79, 3, 'Task \'carousal for my project\' deadline is approaching in 0 day', 'deadline_reminder', 405, 'Unread', 0, '2026-11-17 09:44:25'),
(597, 74, 3, 'New task \'nail studio reels\' has been assigned to you', 'task_assigned', 406, 'Unread', 0, '2026-11-17 11:58:20'),
(598, 74, 3, 'Task \'nail studio reels\' deadline is approaching in 1 day', 'deadline_reminder', 406, 'Unread', 0, '2026-11-17 11:58:20'),
(599, 74, 3, 'New task \'salon reels 2\' has been assigned to you', 'task_assigned', 407, 'Unread', 0, '2026-11-17 13:11:16'),
(600, 74, 3, 'Task \'salon reels 2\' deadline is approaching in 1 day', 'deadline_reminder', 407, 'Unread', 0, '2026-11-17 13:11:16'),
(601, 74, 3, 'New task \'iv drip reel song change\' has been assigned to you', 'task_assigned', 408, 'Unread', 0, '2026-11-17 13:17:32'),
(602, 74, 3, 'Task \'iv drip reel song change\' deadline is approaching in 1 day', 'deadline_reminder', 408, 'Unread', 0, '2026-11-17 13:17:32'),
(603, 75, 3, 'New task \'18 Nov Designs for Regal Dental Clinic\' has been assigned to you', 'task_assigned', 409, 'Read', 1, '2026-11-18 05:42:29'),
(604, 75, 3, 'Task \'18 Nov Designs for Regal Dental Clinic\' deadline is approaching in 0 day', 'deadline_reminder', 409, 'Read', 1, '2026-11-18 05:42:29'),
(605, 75, 3, 'New task \'Create a Regal dental Design for Full Mouth Rehabilitation\' has been assigned to you', 'task_assigned', 410, 'Read', 1, '2026-11-18 05:44:33'),
(606, 75, 3, 'Task \'Create a Regal dental Design for Full Mouth Rehabilitation\' deadline is approaching in 0 day', 'deadline_reminder', 410, 'Read', 1, '2026-11-18 05:44:33');
INSERT INTO `notifications` (`id`, `user_id`, `organization_id`, `message`, `type`, `task_id`, `read_status`, `is_read`, `created_at`) VALUES
(607, 75, 3, 'New task \'Hair Removal Design - Dr Nabila\' has been assigned to you', 'task_assigned', 411, 'Read', 1, '2026-11-18 06:14:07'),
(608, 75, 3, 'Task \'Hair Removal Design - Dr Nabila\' deadline is approaching in 0 day', 'deadline_reminder', 411, 'Read', 1, '2026-11-18 06:14:07'),
(609, 74, 3, 'New task \'Laser Hair Removal - Video - Dr Nabila\' has been assigned to you', 'task_assigned', 412, 'Unread', 0, '2026-11-18 06:41:06'),
(610, 74, 3, 'Task \'Laser Hair Removal - Video - Dr Nabila\' deadline is approaching in 0 day', 'deadline_reminder', 412, 'Unread', 0, '2026-11-18 06:41:06'),
(611, 76, 3, 'New task \'eyebrow lift before, after post\' has been assigned to you', 'task_assigned', 413, 'Unread', 0, '2026-11-18 06:43:09'),
(612, 76, 3, 'Task \'eyebrow lift before, after post\' deadline is approaching in 0 day', 'deadline_reminder', 413, 'Unread', 0, '2026-11-18 06:43:09'),
(613, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 414, 'Unread', 0, '2026-11-18 06:45:11'),
(614, 76, 3, 'Task \'post design\' deadline is approaching in 0 day', 'deadline_reminder', 414, 'Unread', 0, '2026-11-18 06:45:11'),
(615, 76, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 415, 'Unread', 0, '2026-11-18 07:38:11'),
(616, 76, 3, 'Task \'reel cover\' deadline is approaching in 0 day', 'deadline_reminder', 415, 'Unread', 0, '2026-11-18 07:38:11'),
(617, 75, 3, 'New task \'Ad design - Laser Hair removal - Dr Nabila\' has been assigned to you', 'task_assigned', 416, 'Read', 1, '2026-11-18 08:00:58'),
(618, 75, 3, 'Task \'Ad design - Laser Hair removal - Dr Nabila\' deadline is approaching in 0 day', 'deadline_reminder', 416, 'Read', 1, '2026-11-18 08:00:58'),
(619, 75, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 417, 'Read', 1, '2026-11-18 10:47:05'),
(620, 75, 3, 'Task \'post design\' deadline is approaching in 0 day', 'deadline_reminder', 417, 'Read', 1, '2026-11-18 10:47:05'),
(623, 74, 3, 'New task \'edit 2-3 reels\' has been assigned to you', 'task_assigned', 419, 'Unread', 0, '2026-11-18 11:47:27'),
(624, 74, 3, 'Task \'edit 2-3 reels\' deadline is approaching in 1 day', 'deadline_reminder', 419, 'Unread', 0, '2026-11-18 11:47:27'),
(627, 74, 3, 'New task \'Create a Viral Reel Trend on Regal Dental Clinic\' has been assigned to you', 'task_assigned', 421, 'Unread', 0, '2026-11-19 05:04:33'),
(628, 74, 3, 'Task \'Create a Viral Reel Trend on Regal Dental Clinic\' deadline is approaching in 0 day', 'deadline_reminder', 421, 'Unread', 0, '2026-11-19 05:04:33'),
(629, 74, 3, 'New task \'Create Video in Dy Sufyan Project\' has been assigned to you', 'task_assigned', 422, 'Unread', 0, '2026-11-19 05:13:34'),
(630, 74, 3, 'Task \'Create Video in Dy Sufyan Project\' deadline is approaching in 0 day', 'deadline_reminder', 422, 'Unread', 0, '2026-11-19 05:13:34'),
(633, 76, 3, 'New task \'Design For I8\' has been assigned to you', 'task_assigned', 424, 'Unread', 0, '2026-11-19 06:05:04'),
(634, 76, 3, 'Task \'Design For I8\' deadline is approaching in 0 day', 'deadline_reminder', 424, 'Unread', 0, '2026-11-19 06:05:04'),
(635, 75, 3, 'New task \'zsoule content\' has been assigned to you', 'task_assigned', 425, 'Read', 1, '2026-11-19 06:48:35'),
(636, 75, 3, 'Task \'zsoule content\' deadline is approaching in 1 day', 'deadline_reminder', 425, 'Read', 1, '2026-11-19 06:48:35'),
(637, 76, 3, 'New task \'Carousel - Azure Ad\' has been assigned to you', 'task_assigned', 426, 'Unread', 0, '2026-11-19 09:02:37'),
(638, 76, 3, 'Task \'Carousel - Azure Ad\' deadline is approaching in 0 day', 'deadline_reminder', 426, 'Unread', 0, '2026-11-19 09:02:37'),
(639, 74, 3, 'New task \'salon hair color reel\' has been assigned to you', 'task_assigned', 427, 'Unread', 0, '2026-11-19 12:46:35'),
(640, 74, 3, 'Task \'salon hair color reel\' deadline is approaching in 0 day', 'deadline_reminder', 427, 'Unread', 0, '2026-11-19 12:46:35'),
(643, 74, 3, 'New task \'Create a Regal Dental Clinic Video\' has been assigned to you', 'task_assigned', 429, 'Unread', 0, '2026-11-19 12:47:41'),
(644, 74, 3, 'Task \'Create a Regal Dental Clinic Video\' deadline is approaching in 0 day', 'deadline_reminder', 429, 'Unread', 0, '2026-11-19 12:47:41'),
(647, 76, 3, 'New task \'Create design for dr sufyan\' has been assigned to you', 'task_assigned', 431, 'Unread', 0, '2026-11-20 05:26:59'),
(648, 76, 3, 'Task \'Create design for dr sufyan\' deadline is approaching in 0 day', 'deadline_reminder', 431, 'Unread', 0, '2026-11-20 05:26:59'),
(649, 74, 3, 'New task \'nail art reel\' has been assigned to you', 'task_assigned', 432, 'Unread', 0, '2026-11-20 06:04:56'),
(650, 74, 3, 'Task \'nail art reel\' deadline is approaching in 0 day', 'deadline_reminder', 432, 'Unread', 0, '2026-11-20 06:04:56'),
(651, 74, 3, 'New task \'azure reel\' has been assigned to you', 'task_assigned', 433, 'Unread', 0, '2026-11-20 06:18:02'),
(652, 74, 3, 'Task \'azure reel\' deadline is approaching in 0 day', 'deadline_reminder', 433, 'Unread', 0, '2026-11-20 06:18:02'),
(653, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 434, 'Unread', 0, '2026-11-20 06:51:10'),
(654, 76, 3, 'Task \'post design\' deadline is approaching in 0 day', 'deadline_reminder', 434, 'Unread', 0, '2026-11-20 06:51:10'),
(655, 76, 3, 'New task \'carbon laser treatment\' has been assigned to you', 'task_assigned', 435, 'Unread', 0, '2026-11-20 06:58:32'),
(656, 76, 3, 'Task \'carbon laser treatment\' deadline is approaching in 0 day', 'deadline_reminder', 435, 'Unread', 0, '2026-11-20 06:58:32'),
(657, 76, 3, 'New task \'acne scars treatment\' has been assigned to you', 'task_assigned', 436, 'Unread', 0, '2026-11-20 06:59:57'),
(658, 76, 3, 'Task \'acne scars treatment\' deadline is approaching in 0 day', 'deadline_reminder', 436, 'Unread', 0, '2026-11-20 06:59:57'),
(659, 76, 3, 'New task \'laser hair removal post\' has been assigned to you', 'task_assigned', 437, 'Unread', 0, '2026-11-20 07:10:15'),
(660, 76, 3, 'Task \'laser hair removal post\' deadline is approaching in 0 day', 'deadline_reminder', 437, 'Unread', 0, '2026-11-20 07:10:15'),
(661, 74, 3, 'New task \'Add Text on Video\' has been assigned to you', 'task_assigned', 438, 'Unread', 0, '2026-11-20 07:12:55'),
(662, 74, 3, 'Task \'Add Text on Video\' deadline is approaching in 0 day', 'deadline_reminder', 438, 'Unread', 0, '2026-11-20 07:12:55'),
(663, 74, 3, 'New task \'nails reel\' has been assigned to you', 'task_assigned', 439, 'Unread', 0, '2026-11-20 07:17:25'),
(664, 74, 3, 'Task \'nails reel\' deadline is approaching in 0 day', 'deadline_reminder', 439, 'Unread', 0, '2026-11-20 07:17:25'),
(665, 76, 3, 'New task \'Aura by Casraj deal carosel\' has been assigned to you', 'task_assigned', 440, 'Unread', 0, '2026-11-20 07:32:40'),
(666, 76, 3, 'Task \'Aura by Casraj deal carosel\' deadline is approaching in 0 day', 'deadline_reminder', 440, 'Unread', 0, '2026-11-20 07:32:40'),
(667, 74, 3, 'New task \'Create a Regal Dental Clinic 20 Nov Video\' has been assigned to you', 'task_assigned', 441, 'Unread', 0, '2026-11-20 09:40:01'),
(668, 74, 3, 'Task \'Create a Regal Dental Clinic 20 Nov Video\' deadline is approaching in 3 days', 'deadline_reminder', 441, 'Unread', 0, '2026-11-20 09:40:01'),
(669, 74, 3, 'New task \'Creat a Regal Dental Clinic Video\' has been assigned to you', 'task_assigned', 442, 'Unread', 0, '2026-11-20 09:46:13'),
(670, 74, 3, 'Task \'Creat a Regal Dental Clinic Video\' deadline is approaching in 3 days', 'deadline_reminder', 442, 'Unread', 0, '2026-11-20 09:46:13'),
(671, 76, 3, 'New task \'REEL COVERS\' has been assigned to you', 'task_assigned', 443, 'Unread', 0, '2026-11-20 10:21:39'),
(672, 76, 3, 'Task \'REEL COVERS\' deadline is approaching in 0 day', 'deadline_reminder', 443, 'Unread', 0, '2026-11-20 10:21:39'),
(673, 74, 3, 'New task \'Create Skin Radiance Videos 23\' has been assigned to you', 'task_assigned', 444, 'Unread', 0, '2026-11-23 05:17:46'),
(674, 74, 3, 'Task \'Create Skin Radiance Videos 23\' deadline is approaching in 0 day', 'deadline_reminder', 444, 'Unread', 0, '2026-11-23 05:17:46'),
(675, 76, 3, 'New task \'changes in post design\' has been assigned to you', 'task_assigned', 445, 'Unread', 0, '2026-11-23 07:18:31'),
(676, 76, 3, 'Task \'changes in post design\' deadline is approaching in 0 day', 'deadline_reminder', 445, 'Unread', 0, '2026-11-23 07:18:31'),
(677, 76, 3, 'New task \'Ad Design For Azure\' has been assigned to you', 'task_assigned', 446, 'Unread', 0, '2026-11-23 07:39:09'),
(678, 76, 3, 'Task \'Ad Design For Azure\' deadline is approaching in 0 day', 'deadline_reminder', 446, 'Unread', 0, '2026-11-23 07:39:09'),
(679, 74, 3, 'New task \'AI REELS\' has been assigned to you', 'task_assigned', 447, 'Unread', 0, '2026-11-23 09:04:39'),
(680, 74, 3, 'Task \'AI REELS\' deadline is approaching in 1 day', 'deadline_reminder', 447, 'Unread', 0, '2026-11-23 09:04:39'),
(681, 75, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 448, 'Read', 1, '2026-11-23 09:08:07'),
(682, 75, 3, 'Task \'reel covers\' deadline is approaching in 0 day', 'deadline_reminder', 448, 'Read', 1, '2026-11-23 09:08:07'),
(683, 76, 3, 'New task \'reel cover\' has been assigned to you', 'task_assigned', 449, 'Unread', 0, '2026-11-23 09:22:14'),
(684, 76, 3, 'Task \'reel cover\' deadline is approaching in 0 day', 'deadline_reminder', 449, 'Unread', 0, '2026-11-23 09:22:14'),
(685, 75, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 450, 'Read', 1, '2026-11-23 09:31:59'),
(686, 75, 3, 'Task \'post design\' deadline is approaching in 1 day', 'deadline_reminder', 450, 'Read', 1, '2026-11-23 09:31:59'),
(687, 74, 3, 'New task \'edit reels\' has been assigned to you', 'task_assigned', 451, 'Unread', 0, '2026-11-23 09:57:53'),
(688, 74, 3, 'Task \'edit reels\' deadline is approaching in 0 day', 'deadline_reminder', 451, 'Unread', 0, '2026-11-23 09:57:53'),
(689, 74, 3, 'New task \'Create a regal dental clinic viral reel\' has been assigned to you', 'task_assigned', 452, 'Unread', 0, '2026-11-24 04:48:04'),
(690, 74, 3, 'Task \'Create a regal dental clinic viral reel\' deadline is approaching in 0 day', 'deadline_reminder', 452, 'Unread', 0, '2026-11-24 04:48:04'),
(691, 74, 3, 'New task \'Create task for azure\' has been assigned to you', 'task_assigned', 453, 'Unread', 0, '2026-11-24 04:49:34'),
(692, 74, 3, 'Task \'Create task for azure\' deadline is approaching in 0 day', 'deadline_reminder', 453, 'Unread', 0, '2026-11-24 04:49:34'),
(693, 75, 3, 'New task \'Create a Scalling and Polishing Designs\' has been assigned to you', 'task_assigned', 454, 'Read', 1, '2026-11-24 04:52:40'),
(694, 75, 3, 'Task \'Create a Scalling and Polishing Designs\' deadline is approaching in 0 day', 'deadline_reminder', 454, 'Read', 1, '2026-11-24 04:52:40'),
(697, 76, 3, 'New task \'Create a Zsoul Design\' has been assigned to you', 'task_assigned', 456, 'Unread', 0, '2026-11-24 05:22:56'),
(698, 76, 3, 'Task \'Create a Zsoul Design\' deadline is approaching in 0 day', 'deadline_reminder', 456, 'Unread', 0, '2026-11-24 05:22:56'),
(699, 76, 3, 'New task \'zsoule cover\' has been assigned to you', 'task_assigned', 457, 'Unread', 0, '2026-11-24 05:41:02'),
(700, 76, 3, 'Task \'zsoule cover\' deadline is approaching in 0 day', 'deadline_reminder', 457, 'Unread', 0, '2026-11-24 05:41:02'),
(701, 77, 3, 'New task \'ads active\' has been assigned to you', 'task_assigned', 458, 'Read', 1, '2026-11-24 05:45:07'),
(702, 77, 3, 'Task \'ads active\' deadline is approaching in 0 day', 'deadline_reminder', 458, 'Read', 1, '2026-11-24 05:45:07'),
(703, 77, 3, 'New task \'ads camp\' has been assigned to you', 'task_assigned', 459, 'Read', 1, '2026-11-24 05:49:19'),
(704, 77, 3, 'Task \'ads camp\' deadline is approaching in 0 day', 'deadline_reminder', 459, 'Read', 1, '2026-11-24 05:49:19'),
(705, 77, 3, 'New task \'azure physio therapy and behaviour\' has been assigned to you', 'task_assigned', 460, 'Read', 1, '2026-11-24 05:50:50'),
(706, 77, 3, 'Task \'azure physio therapy and behaviour\' deadline is approaching in 0 day', 'deadline_reminder', 460, 'Read', 1, '2026-11-24 05:50:50'),
(707, 76, 3, 'New task \'Ad Design for Skin Radiance\' has been assigned to you', 'task_assigned', 461, 'Unread', 0, '2026-11-24 06:28:31'),
(708, 76, 3, 'Task \'Ad Design for Skin Radiance\' deadline is approaching in 0 day', 'deadline_reminder', 461, 'Unread', 0, '2026-11-24 06:28:31'),
(709, 77, 3, 'New task \'coaching\' has been assigned to you', 'task_assigned', 462, 'Read', 1, '2026-11-24 06:49:32'),
(710, 77, 3, 'Task \'coaching\' deadline is approaching in 0 day', 'deadline_reminder', 462, 'Read', 1, '2026-11-24 06:49:32'),
(711, 76, 3, 'New task \'Announcement Ad Design - Celestial\' has been assigned to you', 'task_assigned', 463, 'Unread', 0, '2026-11-24 07:07:46'),
(712, 76, 3, 'Task \'Announcement Ad Design - Celestial\' deadline is approaching in 0 day', 'deadline_reminder', 463, 'Unread', 0, '2026-11-24 07:07:46'),
(713, 74, 3, 'New task \'Create design for dr sufyan\' has been assigned to you', 'task_assigned', 464, 'Unread', 0, '2026-11-24 07:36:02'),
(714, 74, 3, 'Task \'Create design for dr sufyan\' deadline is approaching in 0 day', 'deadline_reminder', 464, 'Unread', 0, '2026-11-24 07:36:02'),
(717, 76, 3, 'New task \'Create after and Before for hma\' has been assigned to you', 'task_assigned', 466, 'Unread', 0, '2026-11-25 05:03:40'),
(718, 76, 3, 'Task \'Create after and Before for hma\' deadline is approaching in 0 day', 'deadline_reminder', 466, 'Unread', 0, '2026-11-25 05:03:40'),
(719, 76, 3, 'New task \'Create Desings for Sunrise\' has been assigned to you', 'task_assigned', 467, 'Unread', 0, '2026-11-25 05:04:24'),
(720, 76, 3, 'Task \'Create Desings for Sunrise\' deadline is approaching in 0 day', 'deadline_reminder', 467, 'Unread', 0, '2026-11-25 05:04:24'),
(721, 74, 3, 'New task \'Create a Video for Hma 25 Nov\' has been assigned to you', 'task_assigned', 468, 'Unread', 0, '2026-11-25 05:05:03'),
(722, 74, 3, 'Task \'Create a Video for Hma 25 Nov\' deadline is approaching in 0 day', 'deadline_reminder', 468, 'Unread', 0, '2026-11-25 05:05:03'),
(723, 76, 3, 'New task \'Create design for dr sufyan\' has been assigned to you', 'task_assigned', 469, 'Unread', 0, '2026-11-25 05:18:00'),
(724, 76, 3, 'Task \'Create design for dr sufyan\' deadline is approaching in 0 day', 'deadline_reminder', 469, 'Unread', 0, '2026-11-25 05:18:00'),
(725, 79, 3, 'New task \'posting content\' has been assigned to you', 'task_assigned', 470, 'Unread', 0, '2026-11-25 06:16:34'),
(726, 79, 3, 'Task \'posting content\' deadline is approaching in 0 day', 'deadline_reminder', 470, 'Unread', 0, '2026-11-25 06:16:34'),
(727, 76, 3, 'New task \'Ad Post - Train By Ali\' has been assigned to you', 'task_assigned', 471, 'Unread', 0, '2026-11-25 06:23:45'),
(728, 76, 3, 'Task \'Ad Post - Train By Ali\' deadline is approaching in 0 day', 'deadline_reminder', 471, 'Unread', 0, '2026-11-25 06:23:45'),
(729, 79, 3, 'New task \'the premium clinic\' has been assigned to you', 'task_assigned', 472, 'Unread', 0, '2026-11-25 08:25:22'),
(730, 79, 3, 'Task \'the premium clinic\' deadline is approaching in 0 day', 'deadline_reminder', 472, 'Unread', 0, '2026-11-25 08:25:22'),
(731, 79, 3, 'New task \'tiktok posting\' has been assigned to you', 'task_assigned', 473, 'Unread', 0, '2026-11-25 09:20:57'),
(732, 79, 3, 'Task \'tiktok posting\' deadline is approaching in 0 day', 'deadline_reminder', 473, 'Unread', 0, '2026-11-25 09:20:57'),
(733, 74, 3, 'New task \'reels remaing\' has been assigned to you', 'task_assigned', 474, 'Unread', 0, '2026-11-25 09:26:40'),
(734, 74, 3, 'Task \'reels remaing\' deadline is approaching in 0 day', 'deadline_reminder', 474, 'Unread', 0, '2026-11-25 09:26:40'),
(742, 76, 3, 'New task \'REEL COVER\' has been assigned to you', 'task_assigned', 482, 'Unread', 0, '2026-11-25 09:29:58'),
(743, 76, 3, 'Task \'REEL COVER\' deadline is approaching in 0 day', 'deadline_reminder', 482, 'Unread', 0, '2026-11-25 09:29:58'),
(744, 74, 3, 'New task \'Create a Skin Radiance Viral Reels 25 Nov\' has been assigned to you', 'task_assigned', 483, 'Unread', 0, '2026-11-25 09:52:01'),
(745, 74, 3, 'Task \'Create a Skin Radiance Viral Reels 25 Nov\' deadline is approaching in 0 day', 'deadline_reminder', 483, 'Unread', 0, '2026-11-25 09:52:01'),
(746, 76, 3, 'New task \'Create design for dr sufyan 25 Nov\' has been assigned to you', 'task_assigned', 484, 'Unread', 0, '2026-11-25 09:55:43'),
(747, 76, 3, 'Task \'Create design for dr sufyan 25 Nov\' deadline is approaching in 0 day', 'deadline_reminder', 484, 'Unread', 0, '2026-11-25 09:55:43'),
(748, 76, 3, 'New task \'reel covers\' has been assigned to you', 'task_assigned', 485, 'Unread', 0, '2026-11-25 10:19:21'),
(749, 76, 3, 'Task \'reel covers\' deadline is approaching in 0 day', 'deadline_reminder', 485, 'Unread', 0, '2026-11-25 10:19:21'),
(750, 74, 3, 'New task \'Video for i8\' has been assigned to you', 'task_assigned', 486, 'Unread', 0, '2026-11-26 09:20:12'),
(751, 74, 3, 'Task \'Video for i8\' deadline is approaching in 0 day', 'deadline_reminder', 486, 'Unread', 0, '2026-11-26 09:20:12'),
(752, 76, 3, 'New task \'post design\' has been assigned to you', 'task_assigned', 487, 'Unread', 0, '2026-11-26 09:31:50'),
(753, 74, 3, 'New task \'changes in reel\' has been assigned to you', 'task_assigned', 488, 'Unread', 0, '2026-11-26 09:46:34'),
(754, 74, 3, 'Task \'changes in reel\' deadline is approaching in 0 day', 'deadline_reminder', 488, 'Unread', 0, '2026-11-26 09:46:34'),
(755, 74, 3, 'New task \'changes in reel\' has been assigned to you', 'task_assigned', 489, 'Unread', 0, '2026-11-26 10:06:59'),
(756, 74, 3, 'Task \'changes in reel\' deadline is approaching in 1 day', 'deadline_reminder', 489, 'Unread', 0, '2026-11-26 10:06:59'),
(757, 74, 3, 'New task \'Create a Video for i8\' has been assigned to you', 'task_assigned', 490, 'Unread', 0, '2026-11-26 11:06:41'),
(758, 74, 3, 'Task \'Create a Video for i8\' deadline is approaching in 1 day', 'deadline_reminder', 490, 'Unread', 0, '2026-11-26 11:06:41'),
(759, 75, 3, 'New task \'Create  a task for regal dental clinic dental reel\' has been assigned to you', 'task_assigned', 491, 'Read', 1, '2026-11-26 11:35:37'),
(760, 75, 3, 'Task \'Create  a task for regal dental clinic dental reel\' deadline is approaching in 0 day', 'deadline_reminder', 491, 'Read', 1, '2026-11-26 11:35:37'),
(761, 74, 3, 'New task \'one complete procdure and showing all steps  dental treatment No face show\' has been assigned to you', 'task_assigned', 492, 'Unread', 0, '2026-11-30 04:54:11'),
(762, 74, 3, 'Task \'one complete procdure and showing all steps  dental treatment No face show\' deadline is approaching in 0 day', 'deadline_reminder', 492, 'Unread', 0, '2026-11-30 04:54:11'),
(763, 74, 3, 'New task \'Create a Video for The Pointee\' has been assigned to you', 'task_assigned', 493, 'Unread', 0, '2026-11-30 04:57:00'),
(764, 74, 3, 'Task \'Create a Video for The Pointee\' deadline is approaching in 0 day', 'deadline_reminder', 493, 'Unread', 0, '2026-11-30 04:57:00'),
(765, 75, 3, 'New task \'Create a Design for the Pointee\' has been assigned to you', 'task_assigned', 494, 'Read', 1, '2026-11-30 05:09:17'),
(766, 75, 3, 'Task \'Create a Design for the Pointee\' deadline is approaching in 0 day', 'deadline_reminder', 494, 'Read', 1, '2026-11-30 05:09:17'),
(767, 75, 3, 'New task \'Create a Before and After for Regal Dental Clinic\' has been assigned to you', 'task_assigned', 495, 'Read', 1, '2026-11-30 05:13:04'),
(768, 75, 3, 'Task \'Create a Before and After for Regal Dental Clinic\' deadline is approaching in 0 day', 'deadline_reminder', 495, 'Read', 1, '2026-11-30 05:13:04'),
(769, 76, 3, 'New task \'9 POST DESIGNS\' has been assigned to you', 'task_assigned', 496, 'Unread', 0, '2026-11-30 06:47:16'),
(770, 76, 3, 'Task \'9 POST DESIGNS\' deadline is approaching in 0 day', 'deadline_reminder', 496, 'Unread', 0, '2026-11-30 06:47:16'),
(771, 77, 3, 'New task \'ads changes\' has been assigned to you', 'task_assigned', 497, 'Unread', 0, '2026-11-30 08:04:58'),
(772, 77, 3, 'Task \'ads changes\' deadline is approaching in 0 day', 'deadline_reminder', 497, 'Unread', 0, '2026-11-30 08:04:58'),
(773, 76, 3, 'New task \'Create Designs for Hma\' has been assigned to you', 'task_assigned', 498, 'Unread', 0, '2026-11-30 08:38:42'),
(774, 76, 3, 'Task \'Create Designs for Hma\' deadline is approaching in 0 day', 'deadline_reminder', 498, 'Unread', 0, '2026-11-30 08:38:42'),
(775, 75, 3, 'New task \'3 POSTS DESIGN\' has been assigned to you', 'task_assigned', 499, 'Unread', 0, '2026-11-30 09:18:33'),
(776, 75, 3, 'Task \'3 POSTS DESIGN\' deadline is approaching in 0 day', 'deadline_reminder', 499, 'Unread', 0, '2026-11-30 09:18:33'),
(777, 76, 3, 'New task \'3 POSTS DESIGN\' has been assigned to you', 'task_assigned', 500, 'Unread', 0, '2026-11-30 09:19:26'),
(778, 76, 3, 'Task \'3 POSTS DESIGN\' deadline is approaching in 0 day', 'deadline_reminder', 500, 'Unread', 0, '2026-11-30 09:19:26'),
(779, 75, 3, 'New task \'Ad Design - Aura - New Year\' has been assigned to you', 'task_assigned', 501, 'Unread', 0, '2026-11-30 10:08:01'),
(780, 75, 3, 'Task \'Ad Design - Aura - New Year\' deadline is approaching in 0 day', 'deadline_reminder', 501, 'Unread', 0, '2026-11-30 10:08:01'),
(781, 75, 3, 'New task \'Create design for Lamha\' has been assigned to you', 'task_assigned', 502, 'Unread', 0, '2026-11-30 10:09:49'),
(782, 75, 3, 'Task \'Create design for Lamha\' deadline is approaching in 0 day', 'deadline_reminder', 502, 'Unread', 0, '2026-11-30 10:09:49'),
(783, 76, 3, 'Task \'Create design for Lamha\' has been reassigned to you', 'task_reassigned', 502, 'Unread', 0, '2026-11-30 10:29:59'),
(784, 76, 3, 'New task \'Create a add For Jugno salon\' has been assigned to you', 'task_assigned', 503, 'Unread', 0, '2026-12-01 06:34:14'),
(785, 76, 3, 'Task \'Create a add For Jugno salon\' deadline is approaching in 0 day', 'deadline_reminder', 503, 'Unread', 0, '2026-12-01 06:34:14'),
(786, 76, 3, 'New task \'Create a 6 Post for saira Salaon\' has been assigned to you', 'task_assigned', 504, 'Unread', 0, '2026-12-01 07:03:24'),
(787, 76, 3, 'Task \'Create a 6 Post for saira Salaon\' deadline is approaching in 0 day', 'deadline_reminder', 504, 'Unread', 0, '2026-12-01 07:03:24'),
(788, 76, 3, 'New task \'Create Saira Saloon Facebook Cover\' has been assigned to you', 'task_assigned', 505, 'Unread', 0, '2026-12-01 07:29:41'),
(789, 76, 3, 'Task \'Create Saira Saloon Facebook Cover\' deadline is approaching in 0 day', 'deadline_reminder', 505, 'Unread', 0, '2026-12-01 07:29:41'),
(790, 76, 3, 'New task \'Create 3 post of Prememium\' has been assigned to you', 'task_assigned', 506, 'Unread', 0, '2026-12-01 09:37:41'),
(791, 76, 3, 'Task \'Create 3 post of Prememium\' deadline is approaching in 0 day', 'deadline_reminder', 506, 'Unread', 0, '2026-12-01 09:37:41');

-- --------------------------------------------------------

--
-- Table structure for table `organizations`
--

CREATE TABLE `organizations` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `logo_path` varchar(500) DEFAULT NULL,
  `theme_color` varchar(50) DEFAULT '#6a11cb',
  `description` text DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `organizations`
--

INSERT INTO `organizations` (`id`, `name`, `logo_path`, `theme_color`, `description`, `address`, `phone`, `email`, `created_by`, `created_at`) VALUES
(3, 'crawlbytes', './Assets/images/organization-logos/org-3-029d1873368faa5c3aae3b52.jpg', '#0ea5e9', 'CrawalBytes Software Solutions', 'CrawalBytes Office', '0300-0000000', 'info@crawalbytes.com', 69, '2026-10-30 05:21:09'),
(4, 'G-12 Marketing', './Assets/images/organization-logos/org-4-e363a37a3805f3b143942588.jpg', '#6a11cb', 'G-12 Marketing', NULL, NULL, NULL, NULL, '2026-11-14 08:37:00');

-- --------------------------------------------------------

--
-- Table structure for table `organization_settings`
--

CREATE TABLE `organization_settings` (
  `id` int(11) NOT NULL,
  `organization_id` int(11) NOT NULL,
  `logo_url` varchar(255) DEFAULT NULL,
  `site_title` varchar(255) DEFAULT NULL,
  `primary_color` varchar(20) DEFAULT NULL,
  `secondary_color` varchar(20) DEFAULT NULL,
  `dashboard_layout` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`dashboard_layout`)),
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `organization_settings`
--

INSERT INTO `organization_settings` (`id`, `organization_id`, `logo_url`, `site_title`, `primary_color`, `secondary_color`, `dashboard_layout`, `created_at`, `updated_at`) VALUES
(1, 3, NULL, 'CrawalBytes Task Manager', '#0ea5e9', '#0284c7', NULL, '2026-10-30 05:21:09', '2026-10-30 05:21:09');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` int(11) NOT NULL,
  `name` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `organization_id` int(11) DEFAULT NULL,
  `space_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `name`, `description`, `start_date`, `end_date`, `created_by`, `created_at`, `organization_id`, `space_id`) VALUES
(5, 'Azure Clinic', 'Azure Clinic Project', '2026-10-30', '2028-07-31', 69, '2026-10-30 05:21:09', 3, 3),
(6, 'Dr sufian', 'Dr sufian', '2026-10-30', '2027-11-10', 69, '2026-10-30 06:58:59', 3, NULL),
(8, 'Dr Nabila', 'Dr Nabila', '2026-10-30', '2027-06-17', 70, '2026-10-30 11:41:24', 3, NULL),
(9, 'Hm aesthetics', 'Hm aesthetics', '2026-10-31', '2027-06-30', 70, '2026-10-30 11:42:04', 3, NULL),
(10, 'Nail Therapy Studio', 'Nail Therapy Studio', '2026-10-30', '2027-06-30', 70, '2026-10-30 11:42:55', 3, NULL),
(11, 'Falcon', 'Falcon', '2026-10-30', '2027-06-30', 70, '2026-10-30 11:43:20', 3, NULL),
(13, 'Zevergram', 'Zevergram', '2026-10-31', '2028-12-06', 70, '2026-10-30 11:46:05', 3, NULL),
(14, 'Zetek', 'Zetek', '2026-10-30', '2027-11-16', 70, '2026-10-30 11:46:44', 3, NULL),
(15, 'Sunrise', 'Sunrise', '2026-10-30', '2027-10-30', 70, '2026-10-30 11:55:03', 3, NULL),
(16, 'Regal Dental Clinic', 'Regal Dental Clinic', '2026-11-02', '2027-12-09', 70, '2026-11-02 06:41:25', 3, NULL),
(17, 'Clestial Radiance Clinic', 'Clestial Radiance Clinic', '2026-11-02', '2026-12-09', 70, '2026-11-02 06:41:57', 3, NULL),
(18, 'Skin Radiance Clinic', 'Skin Radiance Clinic', '2026-11-11', '2027-12-30', 70, '2026-11-02 06:42:24', 3, NULL),
(19, 'HC Clinic', 'HC Clinic', '2026-11-11', '2026-11-25', 70, '2026-11-02 06:42:42', 3, NULL),
(20, 'Custom Project', 'Custom Project', '2026-11-04', '2028-12-09', 70, '2026-11-04 06:48:08', 3, NULL),
(22, 'Aura By Qasraj', 'Aura By Qasraj', '2026-11-11', '2027-12-15', 70, '2026-11-10 05:18:52', 3, NULL),
(23, 'All Data', 'All Data', '2026-11-12', '2028-12-20', 70, '2026-11-12 12:42:46', 3, NULL),
(24, 'Test', 'Test Project for G-12 Marketing', '2026-11-14', '2026-12-31', 81, '2026-11-14 08:37:00', 4, 4),
(25, 'Youtube Videos', 'Youtube Videos', '2026-11-20', '2026-11-30', 81, '2026-11-14 13:05:48', 4, NULL),
(26, 'Microsoft', 'Microsoft', '2026-11-14', '2026-11-30', 81, '2026-11-14 13:35:29', 4, NULL),
(27, 'Zsoule', 'Zsoule', '2026-11-24', '2027-11-30', 70, '2026-11-24 05:22:15', 3, NULL),
(28, 'The Pointee', 'The Pointee', '2026-11-30', '2027-12-08', 70, '2026-11-30 04:56:20', 3, NULL),
(29, 'Premeium psychiatrist', 'Premeium psychiatrist', '2026-11-30', '2027-12-03', 70, '2026-11-30 06:46:35', 3, NULL),
(30, 'Saira Saloon', 'Saira Saloon', '2026-11-30', '2027-11-04', 70, '2026-11-30 08:20:36', 3, NULL),
(31, 'Ghazal Salon', 'Ghazal Salon', '2026-11-30', '2027-11-18', 70, '2026-11-30 08:21:43', 3, NULL),
(32, 'jugnus salon', 'jugnus salon', '2026-11-30', '2027-11-30', 70, '2026-11-30 08:22:10', 3, NULL),
(33, 'Skinologypk', 'Skinologypk', '2026-11-30', '2027-12-30', 70, '2026-11-30 08:22:37', 3, NULL),
(34, 'Timberline', 'Timberline', '2026-11-30', '2027-12-30', 70, '2026-11-30 08:23:10', 3, NULL),
(35, 'sara english coach', 'sara english coach', '2026-11-30', '2027-12-30', 70, '2026-11-30 08:24:09', 3, NULL),
(36, 'zetek coach ali', 'zetek coach ali', '2026-11-30', '2027-12-02', 70, '2026-11-30 08:24:41', 3, NULL),
(37, 'Admire', 'Admire', '2026-11-30', '2028-01-02', 70, '2026-11-30 08:25:05', 3, NULL),
(38, 'Elite hearing', 'Elite hearing', '2026-11-30', '2027-12-10', 70, '2026-11-30 08:25:34', 3, NULL),
(39, 'lamhaa', 'Client', '2026-11-30', '2027-12-02', 70, '2026-11-30 10:06:24', 3, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `project_members`
--

CREATE TABLE `project_members` (
  `id` int(11) NOT NULL,
  `project_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `project_meta`
--

CREATE TABLE `project_meta` (
  `id` int(11) NOT NULL,
  `project_id` int(11) NOT NULL,
  `main_drive_link` text DEFAULT NULL,
  `figma_link` text DEFAULT NULL,
  `docs_link` text DEFAULT NULL,
  `repo_link` text DEFAULT NULL,
  `scope_summary` text DEFAULT NULL,
  `scope_inclusions` text DEFAULT NULL,
  `scope_exclusions` text DEFAULT NULL,
  `tech_stack` text DEFAULT NULL,
  `primary_color` varchar(30) DEFAULT '#4361ee',
  `secondary_color` varchar(30) DEFAULT '#3f37c9',
  `accent_color` varchar(30) DEFAULT '#f8961e',
  `success_color` varchar(30) DEFAULT '#20a779',
  `dark_color` varchar(30) DEFAULT '#212529',
  `light_color` varchar(30) DEFAULT '#f8f9fa',
  `custom_colors_json` text DEFAULT NULL,
  `typography_heading` varchar(100) DEFAULT 'Segoe UI, sans-serif',
  `typography_body` varchar(100) DEFAULT 'Segoe UI, sans-serif',
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `project_meta`
--

INSERT INTO `project_meta` (`id`, `project_id`, `main_drive_link`, `figma_link`, `docs_link`, `repo_link`, `scope_summary`, `scope_inclusions`, `scope_exclusions`, `tech_stack`, `primary_color`, `secondary_color`, `accent_color`, `success_color`, `dark_color`, `light_color`, `custom_colors_json`, `typography_heading`, `typography_body`, `updated_at`) VALUES
(1, 5, NULL, NULL, NULL, NULL, 'Azure Clinic Project', 'Clinic', '', 'Clinic', '#E01B24', '#3f37c9', '#C64600', '#20a779', '#E66100', '#f8f9fa', NULL, 'Segoe UI, sans-serif', 'Segoe UI, sans-serif', '2026-11-09 11:52:22');

-- --------------------------------------------------------

--
-- Table structure for table `project_resources`
--

CREATE TABLE `project_resources` (
  `id` int(11) NOT NULL,
  `project_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `url` text NOT NULL,
  `category` varchar(50) DEFAULT 'drive',
  `description` text DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `project_resources`
--

INSERT INTO `project_resources` (`id`, `project_id`, `title`, `url`, `category`, `description`, `created_by`, `created_at`, `updated_at`) VALUES
(2, 18, 'New Link', 'https://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz', 'drive', 'https://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz\r\nClient kha rha pichali share video ka bhi refernece lena hn', 70, '2026-11-10 08:56:14', '2026-11-10 09:04:47'),
(3, 18, 'Drive Link', 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77', 'drive', 'Previous Link', 70, '2026-11-10 09:02:57', '2026-11-12 09:37:15'),
(4, 5, 'Saba Blogger 11 November Link', 'https://drive.google.com/drive/folders/1cup3gngQZ5K2icC2XH7egDuJo60CcKi9', 'drive', 'https://drive.google.com/drive/folders/1cup3gngQZ5K2icC2XH7egDuJo60CcKi9', 70, '2026-11-11 08:11:42', '2026-11-11 08:11:42'),
(5, 5, 'Shareen Blogger', 'https://drive.google.com/drive/folders/1CbmLH1ZVDiabDzeFTmhY3YDxq1dNYeEY', 'drive', 'https://drive.google.com/drive/folders/1CbmLH1ZVDiabDzeFTmhY3YDxq1dNYeEY', 70, '2026-11-11 08:12:45', '2026-11-11 08:12:45'),
(6, 5, 'Hydrafacial', 'https://drive.google.com/drive/folders/1WAMmV3yGnLzyIasy1VqRphGNH5kfFbKH', 'drive', 'https://drive.google.com/drive/folders/1WAMmV3yGnLzyIasy1VqRphGNH5kfFbKH', 70, '2026-11-11 08:13:35', '2026-11-11 08:13:35'),
(7, 5, 'Carbon Laster Link', 'https://drive.google.com/drive/folders/1uUAG7NbMnLZUM23u6WRndkAR5KKvunS_', 'drive', 'https://drive.google.com/drive/folders/1uUAG7NbMnLZUM23u6WRndkAR5KKvunS_', 70, '2026-11-11 08:14:46', '2026-11-11 08:14:46'),
(9, 17, 'Videos', 'https://drive.google.com/drive/folders/1b9trx94UM4d-CPi9z2C6jsu4_bH0FSDC?usp=sharing', 'drive', 'https://drive.google.com/drive/folders/1b9trx94UM4d-CPi9z2C6jsu4_bH0FSDC?usp=sharing', 70, '2026-11-11 09:15:28', '2026-11-11 09:15:28'),
(10, 15, 'Content Plan', 'https://docs.google.com/document/d/1OVNSJvqOTJohYrotnSYeJHC7qv-Zqe_YS-jZll8uMik/edit?tab=t.bcp4kymauq5q', 'drive', 'Content Plan \r\nhttps://docs.google.com/document/d/1OVNSJvqOTJohYrotnSYeJHC7qv-Zqe_YS-jZll8uMik/edit?tab=t.bcp4kymauq5q', 70, '2026-11-11 11:19:37', '2026-11-11 11:19:37'),
(11, 16, 'Videos Link', 'https://drive.google.com/drive/u/2/folders/1WVrFYfe58wngYiuqfWIi9Z1oNqGdQbo6', 'drive', 'https://drive.google.com/drive/u/2/folders/1WVrFYfe58wngYiuqfWIi9Z1oNqGdQbo6', 70, '2026-11-11 11:25:32', '2026-11-11 11:25:32'),
(13, 15, 'Instagram Link', 'https://www.instagram.com/sunriseentrprisessmd?rpxt=MTdxbGhnOHM5d2R1Mw==', 'other', 'https://www.instagram.com/sunriseentrprisessmd?rpxt=MTdxbGhnOHM5d2R1Mw==', 70, '2026-11-12 10:28:04', '2026-11-12 10:28:04'),
(14, 20, 'Docs For Company', 'https://docs.google.com/document/d/1q7WoZps6GxC3YioYbaYHvzFqvUiD5YYP0UfTdW_qBVU/edit?tab=t.0', 'other', 'https://docs.google.com/document/d/1q7WoZps6GxC3YioYbaYHvzFqvUiD5YYP0UfTdW_qBVU/edit?tab=t.0', 70, '2026-11-12 11:18:16', '2026-11-12 11:18:16'),
(15, 18, '12 November', 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77', 'drive', 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77', 70, '2026-11-12 11:43:37', '2026-11-12 11:43:37'),
(16, 23, 'Content Plan for Video Editor', 'https://drive.google.com/drive/u/2/folders/1Ewtx6wLWHA-qwW7_phcD96X7zc_Me9KS', 'drive', 'https://drive.google.com/drive/u/2/folders/1Ewtx6wLWHA-qwW7_phcD96X7zc_Me9KS', 70, '2026-11-13 05:36:22', '2026-11-13 07:48:09'),
(17, 16, 'Dr Bilal 12 November', 'https://drive.google.com/drive/u/2/folders/1YavFfRAqmxNCGP5OWeSCdV3fmmqTzPzz', 'drive', 'https://drive.google.com/drive/u/2/folders/1YavFfRAqmxNCGP5OWeSCdV3fmmqTzPzz', 70, '2026-11-13 06:14:35', '2026-11-13 06:14:35'),
(18, 22, '13 November Drive Link Aura by Qasraj', 'https://drive.google.com/drive/folders/12wkUW7hviiHrNrfkzVHhkL3xKEgrPxe1', 'drive', 'https://drive.google.com/drive/folders/12wkUW7hviiHrNrfkzVHhkL3xKEgrPxe1', 70, '2026-11-13 07:33:45', '2026-11-13 07:33:45'),
(19, 16, '13 November', 'https://drive.google.com/drive/u/2/folders/1Fp-e5C6qzKZIfmGyd-4y4K_1EU3ZJk2N', 'drive', 'https://drive.google.com/drive/u/2/folders/1Fp-e5C6qzKZIfmGyd-4y4K_1EU3ZJk2N', 70, '2026-11-13 07:34:42', '2026-11-13 07:34:42'),
(20, 5, 'Azure Folder', 'https://drive.google.com/drive/folders/19CACkZ00-7e83BVdqxXJnEg0S-hvFZWq?usp=drive_link', 'drive', 'https://drive.google.com/drive/folders/19CACkZ00-7e83BVdqxXJnEg0S-hvFZWq?usp=drive_link', 70, '2026-11-13 07:50:41', '2026-11-13 07:50:41'),
(21, 23, 'Crawl Bytes', 'https://drive.google.com/drive/u/2/folders/1Xn_qFVaSFD5GI3jcAdiga8sJST8ig2e5', 'drive', 'https://drive.google.com/drive/u/2/folders/1Xn_qFVaSFD5GI3jcAdiga8sJST8ig2e5', 70, '2026-11-13 07:53:45', '2026-11-13 07:53:45'),
(22, 16, '16 November', 'https://drive.google.com/drive/folders/1PPOOhW8MDN3z1j0GABX-fbDIDRt-lvgQ?usp=sharing', 'drive', '16 November Link', 70, '2026-11-16 06:51:04', '2026-11-16 06:51:04'),
(23, 23, 'Dr Sufuyan 18 November Data', 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', 'drive', 'Dr Sufyan', 70, '2026-11-18 08:51:19', '2026-11-18 08:51:19'),
(24, 6, 'Dr Sufuyan 18 November Data', 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', 'drive', 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', 70, '2026-11-19 04:59:04', '2026-11-19 04:59:04'),
(25, 18, 'Instapage', 'https://www.instagram.com/skinradiance.aesthetics/', 'other', 'https://www.instagram.com/skinradiance.aesthetics/', 70, '2026-11-19 11:54:32', '2026-11-19 11:54:32'),
(26, 18, 'Facebook Page', 'https://www.facebook.com/skinradiance.aesthetics', 'drive', 'https://www.facebook.com/skinradiance.aesthetics', 70, '2026-11-20 11:13:08', '2026-11-20 11:13:08'),
(27, 18, 'Skin Radiance 23', 'https://drive.google.com/drive/folders/1CthmDq4tW3TNfWWE-0zJIjblH-we2t1i', 'drive', 'https://drive.google.com/drive/folders/1CthmDq4tW3TNfWWE-0zJIjblH-we2t1i', 70, '2026-11-24 04:54:27', '2026-11-24 04:54:27'),
(28, 23, 'ZSoule Files', 'https://drive.google.com/drive/folders/1I8yaBB_YqQr57eKuRGR6r9hBvQatB5-1', 'drive', 'https://drive.google.com/drive/folders/1I8yaBB_YqQr57eKuRGR6r9hBvQatB5-1', 70, '2026-11-24 05:19:14', '2026-11-24 05:19:14'),
(29, 5, '24 November Azure', 'https://drive.google.com/drive/u/2/folders/1xzym5SEh_3l62jHvDMrTsVjfFVvOF4DU', 'drive', 'https://drive.google.com/drive/u/2/folders/1xzym5SEh_3l62jHvDMrTsVjfFVvOF4DU', 70, '2026-11-24 06:58:59', '2026-11-24 06:58:59'),
(30, 16, '19 November', 'https://drive.google.com/drive/u/2/folders/1RBoJAAk71RAGPXzLQ06lWr68xkpjngqB', 'drive', 'https://drive.google.com/drive/u/2/folders/1RBoJAAk71RAGPXzLQ06lWr68xkpjngqB', 70, '2026-11-24 07:01:34', '2026-11-24 07:01:34'),
(31, 16, 'Implant Crown Preparing impression record', 'https://drive.google.com/drive/u/2/folders/1CHQEgjPsAE0RLXk6c5llpuEeEliEYymc', 'drive', 'https://drive.google.com/drive/u/2/folders/1CHQEgjPsAE0RLXk6c5llpuEeEliEYymc', 70, '2026-11-24 07:04:01', '2026-11-24 07:04:01'),
(32, 17, 'Instagram', 'https://www.instagram.com/celestial_radiance_aesthetics?rpxt=cTRzbGVzamd0cDd3', 'other', 'Instagram', 70, '2026-11-24 08:15:02', '2026-11-24 08:15:02'),
(33, 9, 'Hma', 'https://drive.google.com/drive/folders/12levcDbqWW8Vz2x-pShjSpUEh2U6Li1g', 'drive', 'https://drive.google.com/drive/folders/12levcDbqWW8Vz2x-pShjSpUEh2U6Li1g', 70, '2026-11-25 05:02:48', '2026-11-25 05:02:48'),
(34, 27, 'Instagram Link', 'https://www.instagram.com/zsoulee?avpt=MXZqaXhta2E1MDAzOA%3D%3D', 'other', 'https://www.instagram.com/zsoulee?avpt=MXZqaXhta2E1MDAzOA%3D%3D', 70, '2026-11-25 09:43:06', '2026-11-25 09:43:06'),
(35, 28, '30 Nov', 'https://drive.google.com/drive/u/2/folders/1_EP4b_KRonbBbFVohKT24fm435FE7KHP', 'drive', 'https://drive.google.com/drive/u/2/folders/1_EP4b_KRonbBbFVohKT24fm435FE7KHP', 70, '2026-11-30 06:05:41', '2026-11-30 06:05:41'),
(36, 9, 'whitening treatment   acne combination treatment', 'https://drive.google.com/drive/folders/18rTM4ckCGeyxx-djfCv-DfFI05mTaa5k', 'drive', 'https://drive.google.com/drive/folders/18rTM4ckCGeyxx-djfCv-DfFI05mTaa5k', 70, '2026-11-30 08:35:27', '2026-11-30 08:35:27'),
(37, 9, 'Added a whole journey of a patient  With different treatments', 'https://drive.google.com/drive/folders/1prwsHsdLE_cPJyVLnta0XZQ5BsJj5vWn', 'drive', 'https://drive.google.com/drive/folders/1prwsHsdLE_cPJyVLnta0XZQ5BsJj5vWn', 70, '2026-11-30 09:36:22', '2026-11-30 09:36:22'),
(38, 9, '1 Video', 'https://drive.google.com/drive/u/2/folders/1q2LGxO_JAt6MGsjSxtBQagmaXtYjjZeh', 'drive', 'https://drive.google.com/drive/u/2/folders/1q2LGxO_JAt6MGsjSxtBQagmaXtYjjZeh', 70, '2026-11-30 09:38:16', '2026-11-30 09:38:16');

-- --------------------------------------------------------

--
-- Table structure for table `push_tokens`
--

CREATE TABLE `push_tokens` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `push_token` varchar(255) NOT NULL,
  `device_type` varchar(50) DEFAULT 'unknown',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `spaces`
--

CREATE TABLE `spaces` (
  `id` int(11) NOT NULL,
  `organization_id` int(11) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `color` varchar(50) DEFAULT '#4f46e5',
  `icon` varchar(50) DEFAULT 'fa-shapes',
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `spaces`
--

INSERT INTO `spaces` (`id`, `organization_id`, `name`, `description`, `color`, `icon`, `created_by`, `created_at`) VALUES
(3, 3, 'General', 'General workspace', '#0ea5e9', 'fa-shapes', 69, '2026-10-30 05:21:09');

-- --------------------------------------------------------

--
-- Table structure for table `tasks`
--

CREATE TABLE `tasks` (
  `id` int(11) NOT NULL,
  `project_id` int(11) NOT NULL,
  `assigned_to` int(11) DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `priority` enum('Critical','High','Medium','Low') DEFAULT 'Medium',
  `status` enum('Pending','In Progress','Completed','Paused','Approved','Rejected') DEFAULT 'Pending',
  `deadline` date DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `location_lat` decimal(10,6) DEFAULT NULL,
  `location_lng` decimal(10,6) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `assignment_type` enum('single','multiple') DEFAULT 'single',
  `is_bulk_task` tinyint(1) DEFAULT 0,
  `notified_via_pwa` tinyint(1) DEFAULT 0 COMMENT 'Track if PWA notification was sent for this task',
  `assigned_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tasks`
--

INSERT INTO `tasks` (`id`, `project_id`, `assigned_to`, `title`, `description`, `priority`, `status`, `deadline`, `created_by`, `location_lat`, `location_lng`, `created_at`, `assignment_type`, `is_bulk_task`, `notified_via_pwa`, `assigned_by`) VALUES
(200, 10, 75, '6 Graphics Post Nail studio', 'data content calender already shared', 'High', 'Approved', '2026-11-02', 69, NULL, NULL, '2026-11-02 06:37:57', 'single', 0, 0, 69),
(204, 5, 74, 'educational reel-acne', 'https://drive.google.com/drive/folders/1YP0a4An63vJHYNF7oybmFkPegIbB4zDU', 'Critical', 'Approved', '2026-11-02', 71, NULL, NULL, '2026-11-02 10:40:07', 'single', 0, 0, 71),
(205, 17, 74, 'voive over reel', 'need reel of celestial radiance aesthetics', 'Critical', 'Approved', '2026-11-02', 71, NULL, NULL, '2026-11-02 11:10:25', 'single', 0, 0, 71),
(209, 16, 74, 'Zirconium Crown: Video Ad Script', 'Docs Link: https://docs.google.com/document/d/14E1Di8_UL08QLOSiszkYjJgAYKbIceMtbVSPneeltZo/edit?tab=t.l3xza1jrjhxe\r\n\r\nVideo References : \r\nhttps://www.pinterest.com/pin/602708362648714181/\r\nhttps://www.pinterest.com/pin/602708362661473284/\r\nhttps://www.pinterest.com/pin/864761565964856092/\r\n\r\n\r\nAd Script for 25 - 30 seconds Video \r\n1. THE PROBLEM \r\nVisual: Close-up of damaged, discolored, or broken teeth.\r\nVoiceover:\r\nAre damaged or discolored teeth affecting your smile?\r\n2. THE EFFECTS \r\nVisual: A person hiding their smile while talking or laughing.\r\nVoiceover:\r\nFeel less confident every time you smile, laugh, or speak?\r\n3. THE SOLUTION \r\nVisual: Dentist showcasing a zirconium crown, followed by a smile transformation.\r\nVoiceover:\r\nZirconium crowns can restore damaged teeth with a natural-looking, tooth-colored finish.\r\n4. THE BENEFITS\r\nVisual: Close-up of a beautiful smile.\r\nOn-screen text:\r\nNatural-Looking Smile\r\nExceptional Strength\r\nLong-Lasting Durability\r\nVoiceover:\r\nEnjoy a beautiful smile with impressive strength, durability, and a natural appearance.\r\n5. CTA \r\nVisual: Patient smiling confidently, followed by clinic logo and contact details.\r\nVoiceover:\r\nDon\'t let damaged teeth hold you back. Book your consultation today and take the first step towards a confident smile!\r\nOn-screen text:\r\nRestore Your Smile Today!\r\nBook Your Consultation Now.', 'Medium', 'Approved', '2026-11-04', 70, NULL, NULL, '2026-11-03 05:05:21', 'single', 0, 0, 70),
(210, 16, 75, 'Dental Posts Batch 2 (Posts 4 to 10)', 'Post 4 : Teeth whitening\r\nFormat: Static service post\r\nHeadline: Thinking about a brighter smile?\r\nSupporting text: Explore professional teeth whitening options with an assessment of your suitability.\r\nVisual: Close-up smile photography with an understated layout.\r\n\r\nPost 5:  Inside the clinic\r\nFormat: Real photography\r\nHeadline: Your care starts here.\r\nSupporting text: A glimpse into the space where your dental appointments take place.\r\nVisual: An actual reception area or treatment room, photographed in natural light.\r\n\r\nPost 6: Braces\r\nFormat: Service spotlight\r\nHeadline: Every smile has its own journey.\r\nSupporting text: Learn how orthodontic braces can help address certain alignment and bite concerns.\r\nVisual: A clean clinical close-up or simple line illustration.\r\n\r\nPost 7: Scaling and polishing\r\nFormat: Educational static post\r\nHeadline: Brushing is important. Professional cleaning matters too.\r\nSupporting text: Learn how professional scaling and polishing help remove plaque and hardened deposits.\r\nVisual: Dental instruments with a short, editorial headline.\r\n\r\n\r\nPost 8: Dental implants\r\nFormat: Service spotlight\r\nHeadline: A closer look at dental implants.\r\nSupporting text: Discover an option for replacing missing teeth and learn whether it may suit your needs.\r\nVisual: A minimal implant illustration or professional model photograph.\r\n\r\nPost 9:  Daily oral care\r\nFormat: Educational graphic\r\nHeadline: Your smile deserves two minutes, twice a day.\r\nSupporting text: A simple reminder to brush twice daily with fluoride toothpaste and maintain your oral hygiene routine.\r\nVisual: Large typography with a tiny toothbrush illustration.\r\n\r\nPost 10: Crowns and bridges\r\nFormat: Educational service post\r\nHeadline: When a tooth needs extra support.\r\nSupporting text: Dental crowns and bridges may help restore damaged teeth or replace missing teeth, depending on the case.\r\nVisual: Simple dental model photography with no unnecessary decoration.', 'High', 'Approved', '2026-11-03', 70, NULL, NULL, '2026-11-03 05:24:15', 'single', 0, 0, 70),
(212, 5, 74, 'Dr Umar facelit Educational Video', 'Dr Umar facelit Educational Video', 'Medium', 'Approved', '2026-11-04', 70, NULL, NULL, '2026-11-03 06:58:13', 'single', 0, 0, 70),
(213, 5, 74, 'Dr Laraib Videos', 'Dr Laraib Videos', 'Medium', 'Approved', '2026-11-03', 70, NULL, NULL, '2026-11-03 06:59:42', 'single', 0, 0, 70),
(214, 17, 74, 'carbon laser', 'voiceover reel', 'Medium', 'Approved', '2026-11-03', 71, NULL, NULL, '2026-11-03 07:14:44', 'single', 0, 0, 71),
(215, 5, 75, 'Create a Creative Ad Design for Azure', 'Create a Creative Ad Design for Azure\r\nGet the ad details form image azure2.0', 'Medium', 'Approved', '2026-11-03', 70, NULL, NULL, '2026-11-03 07:41:59', 'single', 0, 0, 69),
(216, 5, 75, 'Create Coming Soon Desing for Azure', 'Create a Coming Soon design for Azure. In this task, remove all locations other than the Azure location, and use the Azure color scheme that is already defined.', 'Medium', 'Approved', '2026-11-03', 70, NULL, NULL, '2026-11-03 08:28:59', 'single', 0, 0, 70),
(217, 17, 74, 'exosomes', 'reel', 'Medium', 'Approved', '2026-11-04', 71, NULL, NULL, '2026-11-03 09:53:14', 'single', 0, 0, 71),
(218, 9, 77, '2 Camp', 'Hm Clinic Mehreen Ad account \r\none video acne reel \r\none with 2 ads \r\n\r\naudience location check from old camp', 'High', 'Approved', '2026-11-03', 69, NULL, NULL, '2026-11-03 11:15:20', 'single', 0, 0, 69),
(219, 8, 77, 'Update on all ads on different ads account', 'Review camp perfromance on \r\nactive ads', 'High', 'In Progress', '2026-11-03', 69, NULL, NULL, '2026-11-03 11:16:31', 'single', 0, 0, 69),
(220, 9, 76, 'HMA Carousel- make changes in post', 'https://drive.google.com/drive/u/0/folders/14cJ8-B05BGy8deDVMdCZO0D6OvgKwtLd', 'Medium', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-03 12:39:48', 'single', 0, 0, 71),
(221, 6, 75, 'make changes in carousel', 'https://drive.google.com/drive/u/0/folders/1tws4JIHbHPYtU0rUOwwV1oetqtv7MYWC', 'Critical', 'Approved', '2026-11-04', 71, NULL, NULL, '2026-11-03 12:47:21', 'single', 0, 0, 71),
(222, 5, 77, 'azure video ad', 'change awarness camp to new ad dr umer video exsome', 'Medium', 'Completed', '2026-11-04', 69, NULL, NULL, '2026-11-03 13:01:25', 'single', 0, 0, 69),
(223, 18, 75, 'reel covers', 'https://drive.google.com/drive/folders/1bil-EzfU5pa-xBmHVrVwsYXcTSrvziQM', 'Medium', 'Approved', '2026-11-04', 71, NULL, NULL, '2026-11-03 13:10:39', 'single', 0, 0, 71),
(224, 8, 77, 'ad', 'exlude islamabad and rwp location \r\ntarget mention areas only ne nearby \r\nbudget 350 d\r\ndownload image', 'Medium', 'Completed', '2026-11-04', 69, NULL, NULL, '2026-11-04 04:42:52', 'single', 0, 0, 69),
(225, 16, 75, 'Create One design for Dental Implant in English and One in Urdu', 'Project - Regal Dental Clinic : \r\nhttps://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\r\nFor Designs : \r\nCreate One design for Dental Implant in English and One in Urdu \r\nCreate One design for Zirconium Crown in English \r\n\r\nTotal 3 Posts.', 'High', 'Approved', '2026-11-04', 70, NULL, NULL, '2026-11-04 04:59:36', 'single', 0, 0, 70),
(226, 16, 74, 'Create one video for Dental Implant and one video for Zirconium Crown.  Total - 2 Videos.', 'For Video : \r\nhttps://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\r\n\r\nCreate one video for Dental Implant and one video for Zirconium Crown. \r\nTotal - 2 Videos.', 'Medium', 'Approved', '2026-11-05', 70, NULL, NULL, '2026-11-04 05:01:12', 'single', 0, 0, 70),
(227, 8, 77, 'ad audience update', 'microneedling camp need changes in audience', 'Medium', 'Completed', '2026-11-04', 69, NULL, NULL, '2026-11-04 05:26:44', 'single', 0, 0, 69),
(228, 16, 79, 'upload meet video', 'upload meet video on all platforms with detail caption starts with the word meet nd no of experience then next before uploading share caption with me \r\n\r\nalso add their services some of them in list and location cta', 'Medium', 'Approved', '2026-11-04', 69, NULL, NULL, '2026-11-04 05:30:04', 'single', 0, 0, 71),
(229, 20, 78, 'check all projects proggress', 'check all project update nd proggress \r\ncontent shedule nd edits posted \r\nshare report', 'Medium', 'Pending', '2026-11-04', 69, NULL, NULL, '2026-11-04 05:31:21', 'single', 0, 0, 70),
(232, 16, 79, 'Highlights insta cover', 'just create 3-5 highlights covers for instagram', 'High', 'Approved', '2026-11-09', 69, NULL, NULL, '2026-11-04 06:40:19', 'single', 0, 0, 71),
(233, 18, 79, 'Highlights cover', 'just create 3-5 highlights covers for instagram', 'Medium', 'Approved', '2026-11-06', 69, NULL, NULL, '2026-11-04 06:40:52', 'single', 0, 0, 71),
(240, 5, 75, 'azure-posts', 'need 6 new posts', 'Medium', 'Approved', '2026-11-05', 71, NULL, NULL, '2026-11-04 09:04:49', 'single', 0, 0, 71),
(242, 8, 74, 'trend reel', 'https://www.instagram.com/reel/DeE19ncozuB/?rpxt=dHkwOHlhdGcxcWVk', 'Critical', 'Approved', '2026-11-04', 71, NULL, NULL, '2026-11-04 10:53:59', 'single', 0, 0, 71),
(243, 17, 74, 'reel-trend', 'https://www.instagram.com/reel/DeZclw6q6cY/?rpxt=MXRrZG13ZXF2OTd0ZA==', 'Critical', 'Approved', '2026-11-04', 71, NULL, NULL, '2026-11-04 10:56:29', 'single', 0, 0, 71),
(245, 18, 75, 'highlight cover', 'write coming soon on the cover', 'Medium', 'Approved', '2026-11-05', 71, NULL, NULL, '2026-11-04 12:38:22', 'single', 0, 0, 71),
(246, 10, 75, 'nails- changes', 'change the pictures used in the post', 'Critical', 'Approved', '2026-11-05', 71, NULL, NULL, '2026-11-04 12:57:43', 'single', 0, 0, 71),
(247, 18, 74, 'Coming Soon For Skin Radiance', 'SKIN RADIANCE: CONTENT\r\n\r\nREELS TO SHOOT\r\n\r\n\r\nhttps://www.instagram.com/reel/DVgVDs7AT4w/?cplk=MTEzdWc4NDJwM3ZrOA==\r\n\r\nhttps://www.instagram.com/reel/Da8D_y9N9k4/?obrf=MXA4Yjkzbmh0dnBlaQ==\r\n\r\nhttps://www.instagram.com/reel/DeOWW4yyxLz/?obrf=b294YXZocW56Y3Z0\r\n\r\n\r\nhttps://www.instagram.com/reel/Da0LkcipKQ3/?cplk=MWh4Nnp4dzFidmc1OA==\r\n\r\n\r\nhttps://www.instagram.com/reel/DePHuhQKOqL/?psln=dWM0bm56ZGtoYjcz\r\n\r\n\r\n\r\nPOST IDEAS:\r\nhttps://www.instagram.com/p/DdbydIgm-Yy/?vrfl=MXFndWdsMndnNmxhMA==\r\n\r\nhttps://www.instagram.com/p/DdMO_2WTQaI/?vrfl=MWp3c2x4d2xzcnMzOA==\r\n\r\nhttps://www.instagram.com/p/DakUAaMt9HF/?srtk=MXV0bGV3Mmp6dnprdQ==\r\n\r\nhttps://www.instagram.com/p/Dda5TpfChK2/?srtk=MXQ0eW94ZWp6MjVwaw==\r\n\r\nhttps://www.instagram.com/p/DcFeOVEzIhV/?psln=MXNyZWJmb3hqb2oxeA==', 'Medium', 'Approved', '2026-11-05', 70, NULL, NULL, '2026-11-05 09:44:36', 'single', 0, 0, 70),
(249, 20, 77, 'Create a Maketing Plan for Skin Radiance , Clestial , and Azure', 'Create a Maketing Plan for Skin Radiance , Clestial , and Azure', 'Medium', 'In Progress', '2026-11-06', 70, NULL, NULL, '2026-11-05 12:26:38', 'single', 0, 0, 70),
(250, 9, 75, 'HM Aesthetics', '1 design for CO2 Laser Treatment - English and Urdu (Both)\r\n1 Design for Instant Glow - English and Urdu (Both)', 'Medium', 'Approved', '2026-11-05', 70, NULL, NULL, '2026-11-05 13:32:02', 'single', 0, 0, 70),
(252, 16, 74, 'Team Trending Reels', 'Team Trending Reels', 'Critical', 'Approved', '2026-11-06', 70, NULL, NULL, '2026-11-06 05:54:16', 'single', 0, 0, 70),
(253, 5, 77, 'ad', 'https://www.instagram.com/reel/DerRwp-EX0V/\r\n\r\npublish this ad with good audience and nearby location 500/d', 'High', 'Completed', '2026-11-06', 69, NULL, NULL, '2026-11-06 07:33:01', 'single', 0, 0, 69),
(254, 17, 77, 'i8 clinic exsome female ad', 'target high end audience age 24+ budget 400 \r\n\r\nclear caption offering hari treatment', 'Medium', 'Approved', '2026-11-06', 69, NULL, NULL, '2026-11-06 07:46:10', 'single', 0, 0, 69),
(255, 16, 75, 'reel cover', 'https://www.instagram.com/reel/DfWjeaDmDvB/?psln=MWI0Nmg5bGo1ZHZzaQ==', 'Critical', 'Approved', '2026-11-06', 71, NULL, NULL, '2026-11-06 09:32:25', 'single', 0, 0, 71),
(256, 8, 77, '3 ads camp', '3 prp session ad price 22k\r\n6k iv drip session \r\ndeal ad \r\n\r\ndesigns from illyas', 'Medium', 'Completed', '2026-11-06', 69, NULL, NULL, '2026-11-06 09:49:33', 'single', 0, 0, 69),
(257, 8, 75, 'Create 3 ads Design', 'Create 3 ads Design', 'Medium', 'Approved', '2026-11-06', 70, NULL, NULL, '2026-11-06 09:56:24', 'single', 0, 0, 70),
(258, 9, 74, 'HM Aesthetics', 'https://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\r\n\r\nFor Editor : \r\n2 Videos : \r\n1 for Co2 Laser Treatment. \r\n1 for Instant Glow', 'High', 'Completed', '2026-11-06', 70, NULL, NULL, '2026-11-06 11:18:24', 'single', 0, 0, 70),
(259, 8, 77, 'nabile laser ad nd graphic', 'just random pic but text \r\nlaser hair treatment \r\n\r\nbefore after \r\ncontact and location \r\n\r\njust pic no theme', 'High', 'Completed', '2026-11-06', 69, NULL, NULL, '2026-11-06 11:22:19', 'single', 0, 0, 69),
(260, 9, 74, 'HM aesthetics  Create Videos', 'https://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\r\n\r\nFor Editor : \r\n2 Videos : \r\n1 for Co2 Laser Treatment. \r\n1 for Instant Glow', 'Critical', 'Completed', '2026-11-20', 70, NULL, NULL, '2026-11-06 11:22:59', 'single', 0, 0, 71),
(261, 8, 75, 'Dr Nabila', 'https://drive.google.com/drive/folders/1uV4UN_cF2kon5ejC0IRUBXWyI84LxjFk?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto\r\nFor Designer : \r\n1 Post in English \r\nDeadline Today.', 'Medium', 'Approved', '2026-11-06', 70, NULL, NULL, '2026-11-06 11:25:09', 'single', 0, 0, 70),
(262, 8, 75, 'Laser Hair Removal Design', 'Laser Hair Removal Design\r\njust random pic but text\r\nlaser hair treatment', 'High', 'Completed', '2026-11-06', 70, NULL, NULL, '2026-11-06 11:53:18', 'single', 0, 0, 70),
(263, 9, 74, 'Trend-reel', 'https://www.instagram.com/reel/DfP1AKwClWL/?psln=MTh3dzU0bnVxcmJndA==', 'Critical', 'Approved', '2026-11-06', 71, NULL, NULL, '2026-11-06 12:23:12', 'single', 0, 0, 71),
(264, 8, 74, '2 reels-trends', 'https://www.instagram.com/reel/DdpgKuwBCKD/?exln=ZHBwaWd1MGIwa2x6\r\n\r\nhttps://www.instagram.com/reel/DSIUP7Vk8Sl/?vrfl=MTk0NXp6MmVwOGN1YQ==', 'Critical', 'Approved', '2026-11-06', 71, NULL, NULL, '2026-11-06 12:25:05', 'single', 0, 0, 71),
(265, 9, 74, 'procedure reels', 'procedure reels with before & after pictures from raw data', 'Medium', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-06 12:52:55', 'single', 0, 0, 71),
(266, 16, 75, 'reel cover', 'design reel covers on brand theme', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-06 13:03:00', 'single', 0, 0, 71),
(270, 15, 76, 'SUNRISE - CONTENT PLAN', 'SUNRISE - CONTENT PLAN  Post designs\r\nIDEA NO 1\r\n In the Center: Load Shedding Special\r\nHeadline: LIGHTS OUT? (white) / SCREEN STAYS ON (yellow)\r\nSub-headline: Solar-powered displays. No gaps, no downtime.\r\nImage: A dark Islamabad street with a power cut, while one screen glows, powered by solar panels on the pole.\r\nIDEA NO 2\r\n On the Left: Day vs Night\r\nHeadline: DAY SHIFT. (white) / NIGHT SHIFT. (yellow)\r\nSub-headline: Bright in sunlight. Brilliant after dark.\r\nImage: Split-frame of the same screen in harsh afternoon sun and at night\r\n\r\n\r\nIDEA NO 3\r\n On the Left: 11.11 Sale\r\nHeadline: 11.11 IS COMING. (white) / IS YOUR AD READY? (yellow)\r\nSub-headline: Book your screen before the sale rush.\r\nImage: Night road with a big “11.11” glowing on the LED screen, shopping bags in the foreground\r\nIDEA NO 4\r\n On the Right: 5 Seconds\r\nHeadline: YOU HAVE 5 SECONDS. (white) / MAKE THEM COUNT. (yellow)\r\nSub-headline: Ads that get noticed at signal speed.\r\nImage: Traffic signal with a countdown timer, and a screen glowing above the cars.\r\nIDEA NO 5\r\n In the Center: Size Guide\r\nHeadline: WHICH SCREEN (white) / FITS YOU? (yellow)\r\nSub-headline: Indoor. Outdoor. Roadside. Mall.\r\nImage: Four screen sizes shown side by side with a person for scale.\r\nIDEA NO 6\r\n On the Left: Myth vs Fact\r\nHeadline: LED ADS ARE ONLY (white) / FOR BIG BRANDS? (yellow)\r\nSub-headline: Myth. Small businesses win here too.\r\nImage: Stamp-style “MYTH” over a big-brand ad, “FACT” over a local shop ad.\r\nI', 'Medium', 'Approved', '2026-11-09', 70, NULL, NULL, '2026-11-09 05:41:46', 'single', 0, 0, 70),
(271, 17, 76, 'reel covers', 'design all the covers of the reels, that are posted on the account', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-09 06:26:10', 'single', 0, 0, 71),
(272, 16, 75, 'reel covers', 'design reel covers for all posted reels', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-09 06:52:53', 'single', 0, 0, 71),
(273, 16, 75, 'highlights cover', 'first cover: Heading- MEET OUR DOCTOR\r\nsecond cover: Heading- FILLING\r\nthird cover: Heading- SMILE TRANSFORMATION\r\nforth cover: Heading- GAP CLOSING\r\nfifth cover: Heading- Dental Implant', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-09 07:00:09', 'single', 0, 0, 71),
(276, 5, 74, 'AI VIDEO-DR RUQIA', 'SCRIPT:\r\nScene 1: Doctor Feature (0-10 sec)\r\nVisual: The doctor appears right away in a soft Azure red-and-white setting, smiling and facing the camera. Her name and title fade in beside her.\r\nOn-screen text: Ms. Ruqia Nadeem Mir | Clinical Psychologist\r\nVoiceover: “Meet Ms. Ruqia Nadeem Mir, a clinical psychologist, now joining Azure Aesthetics & Physiotherapy Clinic.”\r\n\r\nScene 2: Qualifications (10-20 sec)\r\nVisual: Doctor stays on screen while three credentials appear one by one.\r\nOn-screen text:\r\n\r\nBS Applied Psychology (RIU)\r\nMS Clinical Psychology (RIU)\r\nInternational Certification in Behavior Therapy (IBAO)\r\n\r\nVoiceover: “She holds a BS in Applied Psychology and an MS in Clinical Psychology, along with an international certification in Behavior Therapy.”\r\n\r\nScene 3: Experience (20-28 sec)\r\nVisual: Doctor with a “3+ Years Experience” badge.\r\nOn-screen text: 3+ Years of Experience | Clinical Coordinator, Head of Rehabilitation Department, STEPS-Army Center for Neurodiverse Children\r\nVoiceover: “With over three years of experience, she currently serves as Clinical Coordinator and Head of the Rehabilitation Department at STEPS-Army Center for Neurodiverse Children.”\r\n\r\nScene 4: Treatments (28-38 sec)\r\nVisual: Icons appear one by one, with the doctor in a corner of the frame.\r\nOn-screen text:\r\n\r\nBehavioral Therapy\r\nSpeech Therapy\r\nOccupational Therapy\r\nAutism Support for Children\r\n\r\nVoiceover: “At Azure, she will provide behavioral therapy, speech therapy, occupational therapy, and specialized support for children with autism.”\r\n\r\nScene 5: Call to Action (38-45 sec)\r\nVisual: Azure logo, address and phone numbers.\r\nOn-screen text: Book your child’s consultation today. Ground Floor, West View Plaza, Wilayat Market G13-3, Islamabad | 0316-5656770 | 051-2154378\r\nVoiceover: “Early support makes a difference. Book your child’s consultation at Azure today.”', 'Medium', 'Approved', '2026-11-09', 70, NULL, NULL, '2026-11-09 07:48:41', 'single', 0, 0, 71),
(277, 5, 74, 'Dr Essa Video', 'Dr Essa Video', 'Medium', 'Approved', '2026-11-09', 70, NULL, NULL, '2026-11-09 07:58:31', 'single', 0, 0, 70),
(278, 17, 76, 'post design', 'reference shared', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-09 08:12:57', 'single', 0, 0, 71),
(279, 9, 76, 'reel covers', 'design reel covers of all posted reels', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-09 08:30:23', 'single', 0, 0, 71),
(280, 9, 76, 'highlight covers', 'design all highlight covers on the new color scheme', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-09 08:31:27', 'single', 0, 0, 71),
(281, 18, 79, 'new reels data', 'reels for skin radiance 1,2 funny or trending reels \r\nhttps://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77?usp=sharing', 'Medium', 'In Progress', '2026-11-10', 69, NULL, NULL, '2026-11-09 08:42:28', 'single', 0, 0, 69),
(282, 13, 77, '3 ads campaig', '3 ads campaign', 'High', 'Completed', '2026-11-09', 69, NULL, NULL, '2026-11-09 08:50:04', 'single', 0, 0, 69),
(283, 17, 77, 'new ads idea', 'i8 clinic new ads idea bring more leads in low budget', 'Medium', 'Completed', '2026-11-09', 69, NULL, NULL, '2026-11-09 08:50:52', 'single', 0, 0, 69),
(284, 8, 77, 'nabila 3 ads', '3 ads campaign \r\niv drip \r\nlaser \r\n3 prp \r\n\r\nsame audience as old \r\nresults lowver then 100 per message \r\narea to target near by i8 f6 g sectors d sectors bani gala and old loctaions check', 'Medium', 'Completed', '2026-11-09', 69, NULL, NULL, '2026-11-09 08:52:10', 'single', 0, 0, 69),
(285, 17, 76, 'reel covers', 'design the rest of covers', 'Medium', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-09 09:00:55', 'single', 0, 0, 71),
(286, 17, 76, 'highlight covers', 'cover headings from account', 'Critical', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-09 09:09:53', 'single', 0, 0, 71),
(287, 17, 76, 'reel cover- changes', 'remove lamo from the picture', 'Critical', 'Approved', '2026-11-09', 71, NULL, NULL, '2026-11-09 09:19:23', 'single', 0, 0, 71),
(292, 16, 74, 'AI REELS for dental', 'create 5 more ai generated reels for dental clinic on different procedures', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-09 10:06:40', 'single', 0, 0, 71),
(293, 8, 77, 'glow deal ad', 'budget 400 400 400 on 3 camp', 'Medium', 'Completed', '2026-11-09', 69, NULL, NULL, '2026-11-09 10:07:39', 'single', 0, 0, 69),
(294, 8, 75, 'IV Drip', 'Remove The Text', 'High', 'Approved', '2026-11-09', 77, NULL, NULL, '2026-11-09 10:11:09', 'single', 0, 0, 77),
(296, 9, 76, 'reel cover', 'rest of the highlight covers', 'Medium', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-09 11:15:17', 'single', 0, 0, 70),
(297, 20, 76, '4,5 creative', '5 creative ads for my priofile \r\n\r\nhttps://docs.google.com/document/d/16W9Fmx2_rLypueqQeSMbJwOr4sHuaJH1BEL_VGeOxHU/edit?usp=sharing', 'Medium', 'Approved', '2026-11-10', 69, NULL, NULL, '2026-11-09 11:40:08', 'single', 0, 0, 69),
(298, 6, 76, 'reel covers', 'reel covers of the recent reels', 'Medium', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-09 11:41:46', 'single', 0, 0, 71),
(300, 17, 74, 'Carbon Laser treatment - Video', 'HM wali video dekh kr usi ki tarah bna lo. \r\nVoice change kr lena. \r\nor video ka content or script bh thori change kr lena.', 'High', 'Approved', '2026-11-10', 77, NULL, NULL, '2026-11-10 04:50:09', 'single', 0, 0, 70),
(301, 17, 75, 'IV Drip Therapy for Glowing Skin', 'Headline : IV Drip Therapy for Glowing Skin\r\nVisuals - Before/After \r\nElements', 'High', 'Approved', '2026-11-10', 77, NULL, NULL, '2026-11-10 05:39:14', 'single', 0, 0, 77),
(302, 16, 78, 'GMB post', '5 posts', 'Critical', 'In Progress', '2026-11-10', 69, NULL, NULL, '2026-11-10 06:15:28', 'single', 0, 0, 69),
(303, 16, 79, 'Tiktok posts', 'all posts and schedule  on tiktok', 'Critical', 'Approved', '2026-11-10', 69, NULL, NULL, '2026-11-10 06:16:28', 'single', 0, 0, 71),
(304, 22, 79, 'content calender', 'content calender for salon 2 weeks calender', 'Medium', 'In Progress', '2026-11-11', 69, NULL, NULL, '2026-11-10 07:12:25', 'single', 0, 0, 69),
(305, 8, 76, 'post', 'https://www.instagram.com/p/Der_ISvxDYi/?dlrf=MXVmb3F6ZnowYTFkag==', 'Medium', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-10 09:11:50', 'single', 0, 0, 71),
(306, 6, 76, 'carousel', 'https://www.instagram.com/p/DfI0mrfD_T2/?dlrf=dnQ1bXA0N2JsMDd0', 'Medium', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-10 09:12:53', 'single', 0, 0, 71),
(307, 16, 74, 'AI generated video', 'https://www.instagram.com/reel/DfAVO0Zu1TI/?mdxt=MTN1bXZ0MTZueWM3eQ==', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-10 09:18:13', 'single', 0, 0, 71),
(308, 6, 76, 'post design', 'https://www.instagram.com/p/DePtRhbnO1h/?srtk=djhhbGh1amRmYWJr', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-10 09:19:07', 'single', 0, 0, 71),
(309, 9, 76, 'post design', 'https://www.instagram.com/p/DeO3-fvDKmt/?xtok=dTF4b25jdnFrYm0z', 'Critical', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-10 09:20:03', 'single', 0, 0, 71),
(310, 17, 76, 'post design', 'https://www.instagram.com/p/Ddr85s5sLEQ/?mdxt=MTM1YmM3OWo2dHAzcg==', 'Critical', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-10 09:21:04', 'single', 0, 0, 71),
(311, 18, 74, 'Create a Video on Skin Radiance', 'Create a Video on Skin Radiance\r\nhttps://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz', 'Medium', 'Approved', '2026-11-12', 70, NULL, NULL, '2026-11-10 09:21:42', 'single', 0, 0, 70),
(312, 8, 76, 'post design', 'https://www.instagram.com/p/Dd92CewAeMe/?vrfl=MXR2c2NpZzZ2NzR2cg==', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-10 09:21:47', 'single', 0, 0, 71),
(313, 17, 74, 'ai generated reel', 'https://www.instagram.com/reel/Dc-fdEvTRQB/?rpxt=bDRyMjgyeGo0NXNu', 'Medium', 'Approved', '2026-11-10', 71, NULL, NULL, '2026-11-10 09:22:37', 'single', 0, 0, 71),
(314, 17, 74, 'IV Glow Drip Video - Celestial', 'Video script k according : \r\nSkin glow ke liye creams aur serums hi kaafi nahi?\"\r\nVisuals : Close-up of a woman looking at her dull skin in the mirror.\r\n\r\nIV Glow Drip Therapy ke zariye selected vitamins aur nutrients directly body mein inject kiye jate hain.\r\nVisuals : Aesthetic shots of IV drip setup and treatment preparation.\r\n\r\nYeh therapy skin hydration, nourishment aur antioxidant support provide karne ke liye design ki gayi hai. \r\nVisuals : Woman receiving IV therapy, relaxing comfortably.\r\n\r\nJo aapki skin ko fresh, hydrated aur naturally glowing look dene mein madad karti hai\r\nVisuals : Beautiful close-up shots of healthy-looking, radiant skin.\r\n\r\nVisuals : Before-and-after side-by-side, followed by clinic logo and contact details.\r\nAap bhi IV Glow Drip Therapy ke baare mein jaan\'na chahty hain? Aaj he Celestial Radiance Clinic may apni appointment book krwaein. \r\n\r\nOn-Screen Texts\r\n1. Dull & Tired-Looking Skin?\r\n2. Hydration & Nourishment\r\n3. Antioxidant Support\r\n4. Fresh & Radiant Look', 'High', 'Approved', '2026-11-10', 77, NULL, NULL, '2026-11-10 09:33:49', 'single', 0, 0, 77),
(315, 18, 75, 'Make any design just make it for hiring female aesthetician and receptionist', 'Headline: We’re Hiring!\r\nSubheading: Join our skin & beauty team\r\n\r\nPositions (2):\r\n\r\n1. Female Aesthetician\r\n\r\nFacials, cleansing, waxing & skin treatments\r\nWillingness to learn skincare treatments\r\nPleasant personality and good communication\r\n\r\n2. Female Receptionist\r\n\r\nPolite, confident, well-groomed\r\nGood communication in English & Urdu\r\nAppointments, calls & basic computer skills\r\n\r\nWho can apply:\r\n\r\nFemale candidates only\r\n\r\n\r\n03300346346\r\nskinradianceaesthetics@gmail.com', 'Low', 'Approved', '2026-11-11', 70, NULL, NULL, '2026-11-10 10:16:04', 'single', 0, 0, 70),
(316, 8, 76, 'REEL COVERS', 'ALL THE REEL COVERS', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-10 12:26:45', 'single', 0, 0, 71),
(317, 8, 76, 'HIGHLIGHT COVERS', 'ALL HUGHLIGHT COVERS', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-10 12:27:31', 'single', 0, 0, 70),
(318, 18, 74, 'REELS', 'edit reels for skin radiance', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-10 12:30:28', 'single', 0, 0, 71),
(319, 5, 75, 'Welcome post on azure Dr Mahnoor Khan  MBBS RMP CHPE DHPE MHPE, Advanced Certificate in Aesthetics Canadian Centre Karachi.', 'Welcome post on azure Dr Mahnoor Khan  MBBS RMP CHPE DHPE MHPE, Advanced Certificate in Aesthetics Canadian Centre Karachi.', 'Medium', 'Approved', '2026-11-11', 70, NULL, NULL, '2026-11-10 12:43:47', 'single', 0, 0, 70),
(320, 16, 74, 'Create a Regal Dental Clinic Videos', 'Videos in menton in the below Link Check All the Videos\r\nhttps://drive.google.com/drive/u/2/folders/1WVrFYfe58wngYiuqfWIi9Z1oNqGdQbo6\r\n\r\nlink: https://www.instagram.com/reel/DdubuUJkgx7/?rpxt=c2xtd2U4dmJyYWo2', 'Medium', 'Approved', '2026-11-11', 70, NULL, NULL, '2026-11-11 06:16:39', 'single', 0, 0, 70),
(321, 5, 75, 'DESIGN CHANGE', 'DR MAHNOOR- WELCOME POST', 'Critical', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-11 10:09:56', 'single', 0, 0, 71),
(322, 9, 76, 'Create a Highlists Covers For Hm', 'Create a Highlists Covers For Hm', 'Medium', 'Approved', '2026-11-11', 70, NULL, NULL, '2026-11-11 10:14:02', 'single', 0, 0, 70),
(323, 17, 74, 'AI VIDEOS', 'AI videos on lip fillers, botox, hydrafacial etc', 'Medium', 'Approved', '2026-11-12', 71, NULL, NULL, '2026-11-11 11:30:36', 'single', 0, 0, 71),
(324, 5, 75, 'post', 'design carousel', 'Medium', 'Approved', '2026-11-11', 71, NULL, NULL, '2026-11-11 12:25:06', 'single', 0, 0, 71),
(325, 18, 75, '2 post', '2 post designs from links', 'Medium', 'Approved', '2026-11-12', 71, NULL, NULL, '2026-11-11 12:34:00', 'single', 0, 0, 71),
(326, 17, 76, '3 post design', 'https://www.instagram.com/p/Dahadgfljxp/?xtok=czdrdGgwY2FlMzYz\r\nhttps://www.instagram.com/p/DaV3dnbEkpC/?mdxt=ZmxiaDVvZnZiNzc3\r\nhttps://www.instagram.com/p/DePtlCUG45R/?exln=MWxubndocHVscG53Zw==', 'Medium', 'Approved', '2026-11-12', 71, NULL, NULL, '2026-11-11 13:01:31', 'single', 0, 0, 71),
(328, 18, 74, 'Skin Radiance Clinic Sialkot, Meta Ray-Ban Style Reel', 'Skin Radiance Clinic Sialkot, Meta Ray-Ban Style Reel\r\nRefernce Link: https://www.instagram.com/reels/Dd_0xW5AUuT/\r\nDrive Link\r\nhttps://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz', 'Critical', 'Approved', '2026-11-12', 70, NULL, NULL, '2026-11-12 09:33:57', 'single', 0, 0, 70),
(329, 18, 74, 'Create a Video on Skin Radiance', 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77', 'Medium', 'Approved', '2026-11-12', 70, NULL, NULL, '2026-11-12 11:44:12', 'single', 0, 0, 70),
(330, 16, 74, 'Create a regal Dental Clinic Video', 'https://drive.google.com/drive/u/2/folders/1YavFfRAqmxNCGP5OWeSCdV3fmmqTzPzz', 'Medium', 'Approved', '2026-11-12', 70, NULL, NULL, '2026-11-12 11:48:17', 'single', 0, 0, 70),
(334, 5, 74, 'Create a VIdeo on Azure', 'https://drive.google.com/drive/folders/1CbmLH1ZVDiabDzeFTmhY3YDxq1dNYeEY', 'Medium', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-12 12:12:24', 'single', 0, 0, 70),
(335, 5, 74, 'Create a VIdeo on Azure', 'https://drive.google.com/drive/folders/1cup3gngQZ5K2icC2XH7egDuJo60CcKi9', 'Medium', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-12 12:14:16', 'single', 0, 0, 70),
(337, 17, 74, 'Create a Clestial Rediance Video', 'https://drive.google.com/drive/u/2/folders/1xTDnVZsNpU_jdgJAmuGo9SSWSUQVkZ-k', 'Medium', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-12 12:37:43', 'single', 0, 0, 70),
(338, 15, 76, 'Create 3 post of Sunrise 13 November', 'Create 3 post of Sunrise 13 November', 'Medium', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-13 05:37:46', 'single', 0, 0, 70),
(339, 5, 76, 'Lip Filler Design', 'Lip Fillers : \r\n\r\nHeadline : The Art of Lip Fillers!\r\nSupporting Text : Get your desired lip look with beautiful and balanced definition\r\nCTA : Book Your Consultation Now!\r\nVisuals : Before/After', 'Critical', 'Approved', '2026-11-13', 77, NULL, NULL, '2026-11-13 06:17:39', 'single', 0, 0, 77),
(340, 9, 76, '2 post designs', 'https://www.instagram.com/p/DcCrLMWGsv-/?mdxt=MXNraDM5cjE3NHp5dg==\r\nhttps://www.instagram.com/p/DcyN8ZUgLFc/?rpxt=bWh2bmFscjl0cHBs', 'Medium', 'Approved', '2026-11-13', 71, NULL, NULL, '2026-11-13 06:29:52', 'single', 0, 0, 71),
(341, 6, 76, '3 post designs', 'https://www.instagram.com/p/DdmD3m7AYdA/?dlrf=MXJhcjEzYTczYzh6Zw==\r\nhttps://www.instagram.com/p/DbSDm_7AY4O/?obrf=YmZnOGxhcDJvbHZ1\r\nhttps://www.instagram.com/p/DaHgZRciXZq/?rpxt=MWtncTIya3gzYzB3dw==', 'Medium', 'Approved', '2026-11-13', 71, NULL, NULL, '2026-11-13 06:31:33', 'single', 0, 0, 71),
(343, 5, 76, 'Jawline Thread Lift - Azure', 'Jawline Thread : \r\n\r\nHeadlines : \r\nThe Lift Your Jawline Deserves!\r\n\r\nSupporting text : \r\nRefine your jawline with personalized lifting for beautifully defined contours.\r\n\r\nCTA : Book Your Consultation Now\r\n\r\nAdditional Text on Image just above CTA  : \r\nLove Your Side Profile', 'Critical', 'Approved', '2026-11-13', 77, NULL, NULL, '2026-11-13 07:12:57', 'single', 0, 0, 77),
(345, 16, 75, 'reel cover', 'https://drive.google.com/file/d/1BnMbKqOpNocxH186zZvwXw9ze0u7twvQ/view?usp=sharing', 'Critical', 'Approved', '2026-11-13', 71, NULL, NULL, '2026-11-13 07:35:27', 'single', 0, 0, 71),
(346, 16, 74, 'Creata a regal Dental clinic video 13 nov', 'https://drive.google.com/drive/u/2/folders/1Fp-e5C6qzKZIfmGyd-4y4K_1EU3ZJk2N', 'Medium', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-13 07:36:20', 'single', 0, 0, 70),
(349, 5, 76, 'Hydrafacial Before and afer', 'https://drive.google.com/drive/folders/1WAMmV3yGnLzyIasy1VqRphGNH5kfFbKH', 'Medium', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-13 08:11:22', 'single', 0, 0, 70),
(350, 15, 76, 'Create a Design For sunrise', 'Create a Design For sunrise \r\nhttps://docs.google.com/document/d/1OVNSJvqOTJohYrotnSYeJHC7qv-Zqe_YS-jZll8uMik/edit?tab=t.bcp4kymauq5q', 'Critical', 'Approved', '2026-11-20', 70, NULL, NULL, '2026-11-13 08:16:56', 'single', 0, 0, 71),
(351, 16, 75, 'Make an post of 20% off on all dental procedures till 30 November', 'Make an post of 20% off on all dental procedures till 30 November', 'Medium', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-13 08:22:36', 'single', 0, 0, 70),
(352, 5, 75, 'Create post for Dr Ruqkya same to same with dr mahnoor', 'Create post for Dr Ruqkya same to same with dr mahnoor', 'Low', 'Approved', '2026-11-13', 70, NULL, NULL, '2026-11-13 08:32:14', 'single', 0, 0, 70),
(353, 8, 76, 'trend post', 'https://www.instagram.com/p/DePtRhbnO1h/?vrfl=djhhbGh1amRmYWJr', 'Critical', 'Approved', '2026-11-13', 71, NULL, NULL, '2026-11-13 09:02:15', 'single', 0, 0, 71),
(354, 5, 76, 'Crow Feet - Botox', 'Let Your Eyes Look Younger!', 'Critical', 'Approved', '2026-11-13', 77, NULL, NULL, '2026-11-13 09:57:03', 'single', 0, 0, 77),
(355, 17, 74, 'EDIT TREND REEL', 'https://www.instagram.com/reel/DfU-HD_gh4p/?obrf=MWJjNWY1bTVwZjRqZw==', 'Medium', 'Approved', '2026-11-13', 71, NULL, NULL, '2026-11-13 10:37:27', 'single', 0, 0, 71),
(356, 17, 76, '2 post design left', 'one redesign, one design', 'Medium', 'Approved', '2026-11-13', 71, NULL, NULL, '2026-11-13 13:03:09', 'single', 0, 0, 71),
(360, 25, 82, 'Creaet Youtube Video', 'Creaet Youtube Video', 'Medium', 'In Progress', '2026-11-14', 81, NULL, NULL, '2026-11-14 13:32:39', 'single', 0, 0, 81),
(361, 24, 83, 'Create a webiste', 'Create a webiste', 'Critical', 'In Progress', '2026-11-14', 81, NULL, NULL, '2026-11-14 13:34:14', 'single', 0, 0, 81),
(362, 26, 84, 'Creaett a android app', 'Creaett a android app', 'Medium', 'In Progress', '2026-11-15', 81, NULL, NULL, '2026-11-14 13:37:00', 'single', 0, 0, 81),
(363, 26, 84, 'ticket create website', 'ticket create website', 'Critical', 'Approved', '2026-11-25', 81, NULL, NULL, '2026-11-14 13:40:20', 'single', 0, 0, 81),
(364, 15, 76, 'Create a Desgin For Sunrise 16 nov', 'https://docs.google.com/document/d/1OVNSJvqOTJohYrotnSYeJHC7qv-Zqe_YS-jZll8uMik/edit?tab=t.bcp4kymauq5q\r\n\r\nIDEA NO 2\r\n On the Left: Day vs Night\r\nHeadline: DAY SHIFT. (white) / NIGHT SHIFT. (yellow)\r\nSub-headline: Bright in sunlight. Brilliant after dark.\r\nImage: Split-frame of the same screen in harsh afternoon sun and at night\r\n\r\n\r\n\r\nIDEA NO 3\r\n On the Left: 11.11 Sale\r\nHeadline: 11.11 IS COMING. (white) / IS YOUR AD READY? (yellow)\r\nSub-headline: Book your screen before the sale rush.\r\nImage: Night road with a big “11.11” glowing on the LED screen, shopping bags in the foreground\r\n\r\n\r\nSUNRISE - CONTENT PLAN\r\nIDEA NO 1\r\n In the Center: Load Shedding Special\r\nHeadline: LIGHTS OUT? (white) / SCREEN STAYS ON (yellow)\r\nSub-headline: Solar-powered displays. No gaps, no downtime.\r\nImage: A dark Islamabad street with a power cut, while one screen glows, powered by solar panels on the pole.\r\n\r\n\r\nIDEA NO 4\r\n On the Right: 5 Seconds\r\nHeadline: YOU HAVE 5 SECONDS. (white) / MAKE THEM COUNT. (yellow)\r\nSub-headline: Ads that get noticed at signal speed.\r\nImage: Traffic signal with a countdown timer, and a screen glowing above the cars.\r\n\r\n\r\n\r\nIDEA NO 10\r\n On the Right: Fun Fact\r\nHeadline: DID YOU KNOW? (white) / 8 IN 10 NOTICE (yellow)\r\nSub-headline: Digital screens get noticed more than static boards.\r\nImage: Bold number on a night road background. (Please verify any stat before posting, or use a softer claim.)\r\n    \r\n\r\n\r\nIDEA NO 7\r\n On the Right: Rain Ready\r\nHeadline: RAIN OR SHINE (white) / WE SHINE (yellow)\r\nSub-headline: Weatherproof screens built for Pakistan.\r\nImage: Wet Islamabad road with reflections, and a screen glowing through the rain.', 'Critical', 'Approved', '2026-11-16', 70, NULL, NULL, '2026-11-16 05:06:44', 'single', 0, 0, 70),
(367, 8, 76, 'Create a Post Design of Dr Nabila', 'Create a Post Design of Dr Nabila \r\nhttps://www.instagram.com/p/DfrecuPAP6j/?img_index=4&srtk=MWp5MjltZDg4aWdjNQ==\r\nhttps://www.instagram.com/p/DU6JZL8gukI/?rpxt=eWlsbnZrNDdyb3g3\r\nhttps://www.instagram.com/p/DLp_9MkRVjc/?xtok=MWRrb3Y2c3U5YTU3ag==\r\nhttps://www.instagram.com/p/DW5Kcs5lD_P/?psln=MWprMmk1amxwZGZydg==\r\nhttps://www.instagram.com/p/DYnYAvvFNl_/?dlrf=MTNubWtva3cyZm92Nw==', 'Medium', 'Approved', '2026-11-16', 70, NULL, NULL, '2026-11-16 05:48:25', 'single', 0, 0, 70),
(368, 6, 76, 'Design for  dr sufyan', 'Design for  dr sufyan\r\nhttps://www.instagram.com/p/DPFAK_-iaRm/?xtok=MWoyOG83b2p5eGt6Nw==\r\nhttps://www.instagram.com/p/Db5dVVDDUH0/?xtok=MWtibXRmOGhhNXJjZg==', 'Medium', 'Approved', '2026-11-16', 70, NULL, NULL, '2026-11-16 06:47:23', 'single', 0, 0, 70),
(369, 16, 75, '16 Nov Zirconium Crown Designs', 'https://drive.google.com/drive/folders/1jF3KK5Thn9Iau6Tc9RsI2eD-W1FGiJb_?usp=sharing', 'Medium', 'Approved', '2026-11-17', 70, NULL, NULL, '2026-11-16 06:56:24', 'single', 0, 0, 70),
(370, 16, 74, '16 Nov Crown Prep and Crown befor', '16 Nov Crown Prep and Crown before\r\nhttps://drive.google.com/drive/folders/1shFGZ4QpXKJvk57vR4E1iyD5FquD57Mm?usp=drive_link', 'Medium', 'Approved', '2026-11-17', 70, NULL, NULL, '2026-11-16 07:00:08', 'single', 0, 0, 70),
(371, 18, 75, 'reel cover', 'reel covers for the recent rels', 'Critical', 'Approved', '2026-11-16', 71, NULL, NULL, '2026-11-16 07:29:29', 'single', 0, 0, 71),
(372, 8, 76, 'Creata Post of Dr Nabila', 'Creata Post of Dr Nabila \r\nDrive Link:  https://www.instagram.com/p/DfrecuPAP6j/?img_index=4&srtk=MWp5MjltZDg4aWdjNQ==', 'Critical', 'Approved', '2026-11-18', 70, NULL, NULL, '2026-11-16 07:51:49', 'single', 0, 0, 71),
(373, 8, 76, 'Creata Post of Dr Nabila 16 Nov', 'https://www.instagram.com/p/DLp_9MkRVjc/?xtok=MWRrb3Y2c3U5YTU3ag==', 'Critical', 'Approved', '2026-11-18', 70, NULL, NULL, '2026-11-16 07:52:35', 'single', 0, 0, 71),
(374, 8, 76, 'Creata Post of Dr Nabila 16 Nov ...', 'https://www.instagram.com/p/DW5Kcs5lD_P/?psln=MWprMmk1amxwZGZydg==', 'Critical', 'Approved', '2026-11-18', 70, NULL, NULL, '2026-11-16 07:53:13', 'single', 0, 0, 71),
(375, 8, 76, 'Creata Post of Dr Nabila ..... 16 Nov.', 'https://www.instagram.com/p/DYnYAvvFNl_/?dlrf=MTNubWtva3cyZm92Nw==', 'Critical', 'Completed', '2026-11-18', 70, NULL, NULL, '2026-11-16 07:53:59', 'single', 0, 0, 71),
(376, 9, 76, '16 Nov Create a Hma post', 'https://www.instagram.com/p/DR_XSLkjD3N/?srtk=OHFld3doYzFyNGRy\r\nMust be Completed today', 'Medium', 'Approved', '2026-11-16', 70, NULL, NULL, '2026-11-16 07:58:56', 'single', 0, 0, 70),
(377, 9, 76, 'Create Design for hma', 'https://www.instagram.com/p/DdkPVBXiOhy/?dlrf=c21jNHJobG43Mmk=', 'Medium', 'Completed', '2026-11-17', 70, NULL, NULL, '2026-11-16 08:00:12', 'single', 0, 0, 70),
(378, 9, 76, 'Create a Post for Hma', 'https://www.instagram.com/p/Dc29f25EXKS/?xtok=MXRhMGM3YTlsaTluZw%3D%3D', 'Medium', 'Approved', '2026-11-17', 70, NULL, NULL, '2026-11-16 08:01:25', 'single', 0, 0, 70),
(379, 16, 75, 'Create Veeners Post Befor and After 16 November', 'Create Veeners Post Befor and After 16 November \r\nDrive Link: https://drive.google.com/drive/u/2/folders/11lzIcgiI4UPli87V1k3o3s-oeQ7IZh-E', 'Medium', 'Approved', '2026-11-16', 70, NULL, NULL, '2026-11-16 08:37:50', 'single', 0, 0, 70),
(380, 16, 75, 'Create a upper arch Rehabilition task', 'Create a upper arch Rehabilition task Before and After', 'Medium', 'Approved', '2026-11-17', 70, NULL, NULL, '2026-11-16 08:39:21', 'single', 0, 0, 70),
(381, 5, 74, 'REEL CHANGES', 'add any audio in the background of the reel\r\nhttps://drive.google.com/file/d/1_JElrykbZwKsgaw4h_xSRg4ECowdS6qC/view?usp=sharing', 'Medium', 'Approved', '2026-11-16', 71, NULL, NULL, '2026-11-16 08:42:29', 'single', 0, 0, 71),
(382, 18, 74, 'Coming soon reel', 'https://www.instagram.com/reel/Dd9EAbkOl0Q/?cplk=MTE3bHN1cHp2NnhxOA==', 'Medium', 'Approved', '2026-11-16', 71, NULL, NULL, '2026-11-16 09:07:23', 'single', 0, 0, 71),
(383, 8, 76, 'reel covers', 'reel covers for all the recent reels', 'Critical', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-16 10:14:54', 'single', 0, 0, 71),
(384, 17, 74, 'IV drip reel', 'content shared on whattsapp', 'Medium', 'Approved', '2026-11-16', 71, NULL, NULL, '2026-11-16 10:18:55', 'single', 0, 0, 71),
(385, 17, 74, 'scar subsicion reel', 'content shared on whattsapp', 'Critical', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-16 10:32:54', 'single', 0, 0, 71),
(386, 17, 76, 'REEL COVER', 'reel covers of the recent reels', 'Critical', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-16 11:01:47', 'single', 0, 0, 71),
(387, 5, 75, 'post design', 'design 5 posts from content plan', 'Medium', 'Approved', '2026-11-17', 71, NULL, NULL, '2026-11-16 12:15:47', 'single', 0, 0, 71),
(389, 17, 74, 'AI VIDEOS', 'create ai reels on different procedure that doesnot contain voiceover-asmr reels', 'Critical', 'Pending', '2026-11-26', 71, NULL, NULL, '2026-11-16 12:27:41', 'single', 0, 0, 71),
(390, 16, 74, 'Video for Regal Dental', 'Scene 1 – Opening hook\r\nHeadline : Your Smile Deserves the Best Care!\r\nSupporting Text : Complete Dental Solutions Under One Roof\r\n\r\nScene 2 – Treatment slides : \r\n\r\n01. Scaling - Remove plaque and tartar for cleaner, healthier-looking teeth.\r\n02. Teeth Whitening - Brighten your smile with professional whitening.\r\n03. Tooth Filling - Restore teeth affected by cavities and decay.\r\n04. Root Canal Treatment - Treat infected tooth pulp and help preserve your natural tooth.\r\n05. Tooth Extraction - Professional removal of damaged or problematic teeth.\r\n06. Dental Crown - Restore tooth strength, shape and appearance.\r\n07. Dental Implants - Replace missing teeth with a long-term tooth replacement option.\r\n08. Braces / Aligners - Straighten teeth and improve smile alignment.\r\n\r\nScene 3 - Closing CTA : \r\nText on screen:\r\n\r\nYour Perfect Smile Starts Here!\r\n- Expert Dental Care\r\n- Modern Treatment Options\r\n- Personalized Attention\r\nBook Your Appointment Today!\r\n\r\nAdd clinic logo, location, phone number and WhatsApp icon.', 'High', 'Approved', '2026-11-17', 77, NULL, NULL, '2026-11-16 12:31:02', 'single', 0, 0, 77),
(391, 16, 76, 'Carousel For Regal Dental Clinic Ad', '01. Scaling - Remove plaque and tartar for cleaner, healthier-looking teeth.\r\n02. Teeth Whitening - Brighten your smile with professional whitening.\r\n03. Tooth Filling - Restore teeth affected by cavities and decay.\r\n04. Root Canal Treatment - Treat infected tooth pulp and help preserve your natural tooth.\r\n05. Tooth Extraction - Professional removal of damaged or problematic teeth.\r\n06. Dental Crown - Restore tooth strength, shape and appearance.\r\n07. Dental Implants - Replace missing teeth with a long-term tooth replacement option.\r\n08. Braces / Aligners - Straighten teeth and improve smile alignment.\r\n\r\nLast Slide : \r\nHeadline : Your Smile Deserves the Best Care!\r\nSupporting Text : Complete Dental Solutions Under One Roof\r\nText on screen:\r\nYour Perfect Smile Starts Here!\r\n- Expert Dental Care\r\n- Modern Treatment Options\r\n- Personalized Attention\r\n\r\nClosing CTA : Book Your Appointment Today!', 'High', 'Approved', '2026-11-17', 77, NULL, NULL, '2026-11-16 12:34:48', 'single', 0, 0, 77),
(392, 16, 74, 'smile makeover reel', 'changes in the ai reel that was edited before', 'Critical', 'Approved', '2026-11-17', 71, NULL, NULL, '2026-11-16 12:40:37', 'single', 0, 0, 71),
(393, 16, 74, 'AI REELS', 'ASMR reels for dental procedure not containing voice over', 'Medium', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-16 12:41:28', 'single', 0, 0, 71),
(394, 22, 74, 'SALON REELS', 'Edit salon content- reel on menicure, pedicure & hair color\r\n\r\nhttps://drive.google.com/drive/folders/12wkUW7hviiHrNrfkzVHhkL3xKEgrPxe1', 'Medium', 'Approved', '2026-11-17', 71, NULL, NULL, '2026-11-16 12:51:11', 'single', 0, 0, 71),
(395, 16, 75, 'Static Image Post for Regal Dental', 'Headline : 5 smile concerns veneers can fix \r\n\r\nSupporting text with images : \r\nStained or discolored teeth. \r\nGaps between the teeth\r\nChipped or worn teeth\r\nMinor misalignment\r\nUneven tooth shape \r\n\r\nCTA : Book Your Consultation Now', 'High', 'Approved', '2026-11-17', 77, NULL, NULL, '2026-11-16 12:52:22', 'single', 0, 0, 70),
(396, 10, 74, 'BOOK YOUR APPOINTMENT  NAIL THERAPY STUDIO', 'https://photos.app.goo.gl/AWgF1TcNShbLbcNE6\r\nuse content form this \r\nhttps://www.instagram.com/p/DeI_FKMheTV/ this reel \r\n\r\n\r\nBOOK YOUR APPOINTMENT\r\n\r\nNAIL THERAPY STUDIO', 'Medium', 'Approved', '2026-11-17', 70, NULL, NULL, '2026-11-17 05:19:06', 'single', 0, 0, 70),
(398, 16, 75, 'Scaliing and Pollishing For Regal Dental Clinic', 'https://drive.google.com/drive/u/2/folders/1m7eTEuuD0Ejdt2dA_UUr5zGVYQmsV_SU', 'Medium', 'Approved', '2026-11-18', 70, NULL, NULL, '2026-11-17 05:21:59', 'single', 0, 0, 70),
(399, 5, 75, 'Static Post For Azure', 'Headline : Co2 Laser Treatment \r\nSupporting Text : Visible Improvement Over Time\r\nCTA : Book Your Consultation Now\r\n\r\nReference Image Dekho', 'Critical', 'Approved', '2026-11-17', 77, NULL, NULL, '2026-11-17 05:56:02', 'single', 0, 0, 70),
(400, 15, 76, 'post', 'complete content calendar', 'Medium', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-17 08:31:39', 'single', 0, 0, 71),
(401, 20, 76, 'reel cover', 'just text use good background with solid colors \r\n\r\n\"Don\'t just use social media to get customers. Use it to build relationships with the people who could become your customers\"\r\n\r\nonly that text', 'Medium', 'Paused', '2026-11-18', 69, NULL, NULL, '2026-11-17 08:33:22', 'single', 0, 0, 69),
(402, 20, 76, '2 carousal', 'you can use little different color or design idea or background \r\nhttps://docs.google.com/document/d/1u9mcv5IusowkG_uC1sETQMPnDtGKWDT8z9r9Hhd5-Is/edit?usp=sharing\r\n\r\nits 2 carousal.', 'Medium', 'Paused', '2026-11-19', 69, NULL, NULL, '2026-11-17 08:54:03', 'single', 0, 0, 69),
(403, 16, 75, 'Create a Desing for braces for regal dental clinic', 'Create a Desing for braces for regal dental clinic', 'Medium', 'Approved', '2026-11-17', 70, NULL, NULL, '2026-11-17 08:54:14', 'single', 0, 0, 70),
(404, 16, 75, 'Dental Implant Design for Regal Dental Clinic', 'Dental Implant Design for Regal Dental Clinic', 'Low', 'Approved', '2026-11-18', 70, NULL, NULL, '2026-11-17 08:56:02', 'single', 0, 0, 70),
(405, 20, 79, 'carousal for my project', 'shared reel carousal', 'Low', 'In Progress', '2026-11-17', 69, NULL, NULL, '2026-11-17 09:44:25', 'single', 0, 0, 69),
(406, 10, 74, 'nail studio reels', 'https://photos.app.goo.gl/AWgF1TcNShbLbcNE6', 'Critical', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-17 11:58:20', 'single', 0, 0, 71),
(407, 22, 74, 'salon reels 2', 'content from their drive', 'Critical', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-17 13:11:16', 'single', 0, 0, 71),
(408, 17, 74, 'iv drip reel song change', 'song change', 'Medium', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-17 13:17:32', 'single', 0, 0, 71),
(409, 16, 75, '18 Nov Designs for Regal Dental Clinic', 'https://drive.google.com/drive/u/2/folders/1shFGZ4QpXKJvk57vR4E1iyD5FquD57Mm', 'Medium', 'Approved', '2026-11-18', 70, NULL, NULL, '2026-11-18 05:42:29', 'single', 0, 0, 70),
(410, 16, 75, 'Create a Regal dental Design for Full Mouth Rehabilitation', 'Create a Regal dental Design for Full Mouth Rehabilitation\r\nhttps://drive.google.com/drive/u/2/folders/1VWZzvyeADAqxL6EP3AEVKyb6hfwGMT4Z', 'Medium', 'Approved', '2026-11-18', 70, NULL, NULL, '2026-11-18 05:44:33', 'single', 0, 0, 70),
(411, 8, 75, 'Hair Removal Design - Dr Nabila', 'Ad 1 : \r\nHeadlines - \r\nTired of Shaving? Choose Permanent Laser Hair Removal!\r\n\r\nFace | Full Body \r\nPrices sir sy pooch kr btaon ga. \r\n\r\n70% OFF \r\n\r\nAd 2 :  Before After \r\n\r\nHeadline : \r\nPermanent Laser Hair Removal\r\n\r\nSupporting Text : \r\nSmooth, Hair-Free Skin with Advanced Laser Technology.\r\n\r\n70% OFF\r\n\r\nFace | Full Body \r\nPrices sir sy poch kr btaon ga', 'High', 'Approved', '2026-11-18', 77, NULL, NULL, '2026-11-18 06:14:07', 'single', 0, 0, 77),
(412, 8, 74, 'Laser Hair Removal - Video - Dr Nabila', 'Text : \r\nRazor? No, Thanks! It\'s Time for Laser.\r\nCTA : For Smoother skin, Book Your Laser Hair Removal Session Today!\r\nClinic logo and detais', 'High', 'Approved', '2026-11-18', 77, NULL, NULL, '2026-11-18 06:41:06', 'single', 0, 0, 77),
(413, 6, 76, 'eyebrow lift before, after post', 'images from pinterest', 'Medium', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-18 06:43:09', 'single', 0, 0, 71);
INSERT INTO `tasks` (`id`, `project_id`, `assigned_to`, `title`, `description`, `priority`, `status`, `deadline`, `created_by`, `location_lat`, `location_lng`, `created_at`, `assignment_type`, `is_bulk_task`, `notified_via_pwa`, `assigned_by`) VALUES
(414, 6, 76, 'post design', 'https://www.instagram.com/p/DbSDm_7AY4O/?obrf=YmZnOGxhcDJvbHZ1&img_index=1', 'Medium', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-18 06:45:11', 'single', 0, 0, 71),
(415, 17, 76, 'reel cover', 'https://drive.google.com/file/d/1-Ub8yw7VFAoSDC9-Otstfs0Sc_Ei0NH6/view?usp=sharing', 'Critical', 'Approved', '2026-11-18', 71, NULL, NULL, '2026-11-18 07:38:11', 'single', 0, 0, 71),
(416, 8, 75, 'Ad design - Laser Hair removal - Dr Nabila', 'Headline : Advanced Laser Hair Removal\r\n\r\nText Above Razor : \r\nبار بار شیونگ سے تنگ آ گئے ہو؟\r\n\r\nText Above Laser : \r\nIt\'s Time For Laser Hair Removal!\r\n\r\n70% OFF \r\n\r\nFace \r\nFull Body', 'Medium', 'Approved', '2026-11-18', 77, NULL, NULL, '2026-11-18 08:00:58', 'single', 0, 0, 77),
(417, 5, 75, 'post design', 'from the content plan', 'Critical', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-18 10:47:05', 'single', 0, 0, 71),
(419, 10, 74, 'edit 2-3 reels', 'from the drive', 'Medium', 'Completed', '2026-11-19', 71, NULL, NULL, '2026-11-18 11:47:27', 'single', 0, 0, 71),
(421, 16, 74, 'Create a Viral Reel Trend on Regal Dental Clinic', 'Create a Viral Reel Trend on Regal Dental Clinic', 'Medium', 'Approved', '2026-11-20', 70, NULL, NULL, '2026-11-19 05:04:33', 'single', 0, 0, 70),
(422, 6, 74, 'Create Video in Dy Sufyan Project', 'Create Video in Dy Sufyan Project', 'Medium', 'Approved', '2026-11-19', 70, NULL, NULL, '2026-11-19 05:13:34', 'single', 0, 0, 70),
(424, 17, 76, '2 Design For i8 Clinic', 'https://www.instagram.com/p/DWSCpZ4EYSA/?mdxt=MTJ3Zjc1cW9pbG11YQ%3D%3D\r\nhttps://www.instagram.com/p/DeeMXzDiJ1z/?exln=MWFrMjlzcGp2NTRzbg%3D%3D', 'Medium', 'Approved', '2026-11-19', 70, NULL, NULL, '2026-11-19 06:05:04', 'single', 0, 0, 70),
(425, 20, 75, 'zsoule content', '10 posts \r\nlogo, icon branding colors\r\nhttps://docs.google.com/document/d/1YKr9GAAAH7J0h2YHgsbydb0BIraY0lntAew6ZreNYlg/edit?usp=sharing', 'High', 'Approved', '2026-11-20', 69, NULL, NULL, '2026-11-19 06:48:35', 'single', 0, 0, 69),
(426, 5, 76, 'Carousel - Azure Ad', 'Headline on All 9 Slides : \r\nYour Trusted Destination for Aesthetic Treatments\r\n\r\nTreatments : \r\n1. Jawline Threadlift\r\n2. IV Drip \r\n3. Lip Fillers\r\n4. PRP Hair\r\n5. Botox Crow Feet\r\n6. Microneedling with PRP\r\n7. Dark Circles Treatment\r\n8. Hydrafacial \r\n9. Laser Hair Removal \r\n\r\n\r\nLast Slide \" \r\nYour Beauty Goals Deserve the Right Expertise.\r\nAdvanced aesthetic treatments. \r\nPersonalized attention. \r\nProfessional care\r\n\r\nEvery treatment begins with understanding your needs.\r\nBook Your Consultation Today.', 'High', 'Approved', '2026-11-19', 77, NULL, NULL, '2026-11-19 09:02:37', 'single', 0, 0, 77),
(427, 22, 74, 'salon hair color reel', ',,', 'Critical', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-19 12:46:35', 'single', 0, 0, 71),
(429, 16, 74, 'Create a Regal Dental Clinic Video', 'https://drive.google.com/drive/u/2/folders/1RBoJAAk71RAGPXzLQ06lWr68xkpjngqB', 'Medium', 'Approved', '2026-11-19', 70, NULL, NULL, '2026-11-19 12:47:41', 'single', 0, 0, 70),
(431, 6, 76, 'Create design for dr sufyan', 'Create design for dr sufyan\r\nIn sb pictures mein aankhein hidden hngi', 'Critical', 'Approved', '2026-11-20', 70, NULL, NULL, '2026-11-20 05:26:59', 'single', 0, 0, 71),
(432, 22, 74, 'nail art reel', 'content in the drive', 'Medium', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-20 06:04:56', 'single', 0, 0, 71),
(433, 5, 74, 'azure reel', 'https://drive.google.com/drive/folders/1827WGB2MfBFoaCuQZVTYuZphTaPE5jqp?usp=drive_link', 'Medium', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-20 06:18:02', 'single', 0, 0, 71),
(434, 9, 76, 'post design', 'Post Idea: Which Treatment Is Actually Right For You? (5-slide carousel)\r\n\r\nSlide 1: Cover\r\n\r\n	•	Text: WHICH TREATMENT IS ACTUALLY RIGHT FOR YOU? \r\n	•	Visual: plain studio background. Four hands enter from different edges of the frame, two holding syringes and two holding small vials. Nails are manicured, with a few rings. The text sits in the center, overlapping the hands and vials slightly for an editorial look.\r\n\r\nSlide 2: Botox\r\n\r\n	•	Text: NOTICING EXPRESSION LINES WHEN YOU SMILE OR FROWN?\r\n= That\'s a Botox thing\r\n	•	Visual: Close-up of a woman lying back with her eyes closed. A gloved hand (blue gloves) steadies her forehead while another injects near the brow area. The photo has a dark overlay so the text stays readable.\r\n\r\nSlide 3: Filler\r\n\r\n	•	Text: FEELING LIKE YOUR CHEEKS OR LIPS LOST SOME VOLUME?\r\n= That\'s a Filler thing\r\n	•	Visual: Close-up of the lower face, with a syringe approaching the lips and a gloved hand supporting the chin. Soft, muted tones with a dark overlay.\r\n\r\nSlide 4: Microneedling\r\n\r\n	•	Text: DULL SKIN, TEXTURE, OR JUST NOT \"GLOWY\" ANYMORE?\r\n= That\'s a Microneedling thing\r\n	•	Visual: A woman\'s face in profile, tilted back, while a practitioner in black gloves runs a microneedling pen along her jawline and chin. Same dark overlay.\r\n\r\nSlide 5: CTA\r\n\r\n	•	Text: NOT SURE WHICH ONE IS FOR YOU?\r\nThat\'s what consultations are for: Book yours with us today\r\n	•	Visual: Side profile close-up of a woman\'s face with hand-drawn black marker arrows and dotted lines mapping the face (around the eye, cheek, and jawline), like a treatment-planning sketch. The clinic logo sits at the bottom center.', 'Medium', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-20 06:51:10', 'single', 0, 0, 70),
(435, 9, 76, 'carbon laser treatment', 'offer post\r\n15000 old price \r\n10,000 new price\r\n30% off on carbon laser treatment \r\nFREE CONSULTATION (for skin analysis)', 'Critical', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-20 06:58:31', 'single', 0, 0, 71),
(436, 9, 76, 'acne scars treatment', 'For acne scars treatment \r\n\r\n20% off on package of 3 sessions', 'Critical', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-20 06:59:57', 'single', 0, 0, 71),
(437, 8, 76, 'laser hair removal post', 'Post Idea: This is why we recommend laser hair reduction\r\nText:\r\n	•	Top (small): logo of the clinic\r\n	•	Headline: This is why we recommend laser hair reduction\r\n	•	Five benefit points placed around a circle:\r\n	1.	Smooth, Even Skin Texture (top)\r\n	2.	Long-Term Cost Effective (right)\r\n	3.	Prevents Ingrown Hairs (bottom right)\r\n	4.	Reduces Hair Growth Permanently (bottom left)\r\n	5.	Slows Down Regrowth Over Time (left)\r\n\r\nVisual:\r\n\r\n	•	Close-up of a bare back with the laser handpiece (white device) gliding over skin that has clear gel on it. The practitioner\'s gloved hand is visible at the right edge.\r\n	•	Warm, natural skin tones with a soft dark overlay so the white text stays readable.\r\n	•	A thin white circle outline sits in the center of the back, with five small dots on it. Each dot has a benefit label next to it, so the circle works like a mini infographic.\r\n	•	Headline sits in the upper half, benefits in the lower half, and the handle is placed above the headline.', 'Critical', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-20 07:10:15', 'single', 0, 0, 71),
(438, 9, 74, 'Add Text on Video', 'Carbon Laser : \r\nhttps://www.instagram.com/reel/Dfg7a5ZDO3w/?gwpx=MTZmbjg0ejd4eTcxdw==\r\n33% OFF Now!\r\n\r\nBook Your Free Consultation Today!\r\n\r\n\r\nAcne Scar Treatment : \r\nhttps://www.instagram.com/reel/Debx2wckmBl/?evlk=enVsdjYyNGV5YjJl\r\n20% OFF on Package of 3!\r\nBook Your Free Consultation Today!', 'Critical', 'Approved', '2026-11-20', 77, NULL, NULL, '2026-11-20 07:12:55', 'single', 0, 0, 77),
(439, 10, 74, 'nails reel', 'any video from their data', 'Critical', 'Completed', '2026-11-20', 71, NULL, NULL, '2026-11-20 07:17:25', 'single', 0, 0, 71),
(440, 22, 76, 'Aura by Casraj deal carosel', 'Aura by Casraj deal carosel', 'Medium', 'Approved', '2026-11-20', 70, NULL, NULL, '2026-11-20 07:32:40', 'single', 0, 0, 70),
(441, 16, 74, 'Create a Regal Dental Clinic 20 Nov Video', 'https://drive.google.com/drive/folders/1vEgBdSDECPSkVz8y3s34GMHEmL7sFMxg?usp=drive_link', 'Medium', 'Paused', '2026-11-23', 70, NULL, NULL, '2026-11-20 09:40:01', 'single', 0, 0, 70),
(442, 16, 74, 'Creat a Regal Dental Clinic Video', 'https://drive.google.com/drive/u/2/folders/1CHQEgjPsAE0RLXk6c5llpuEeEliEYymc', 'Medium', 'Paused', '2026-11-23', 70, NULL, NULL, '2026-11-20 09:46:13', 'single', 0, 0, 70),
(443, 9, 76, 'REEL COVERS', '2 recent reels on account', 'Critical', 'Approved', '2026-11-20', 71, NULL, NULL, '2026-11-20 10:21:39', 'single', 0, 0, 71),
(444, 18, 74, 'Create Skin Radiance Videos 23', 'https://www.instagram.com/reels/DewoKyvDbRe/\r\nhttps://www.instagram.com/reels/Ddt6SYysZkP/\r\nhttps://www.instagram.com/reels/DfxOkJsxIEc/\r\nhttps://www.instagram.com/reels/DeR7FF2PW8I/\r\n\r\n\r\nhttps://drive.google.com/drive/folders/1CthmDq4tW3TNfWWE-0zJIjblH-we2t1i', 'Medium', 'Approved', '2026-11-23', 70, NULL, NULL, '2026-11-23 05:17:46', 'single', 0, 0, 70),
(445, 8, 76, 'changes in post design', 'hair removal post- reference picture shared on whattsapp', 'Medium', 'Approved', '2026-11-23', 71, NULL, NULL, '2026-11-23 07:18:31', 'single', 0, 0, 71),
(446, 5, 76, 'Ad Design For Azure', 'Dull Skin? \r\nUneven Skin Tone?\r\nRought Texture? \r\nAcne Marks?\r\n\r\nFix it Now\r\n\r\nWith Our Skin Brightening Treatment\r\n\r\nBefore - After One Session - After 2 Sessions - After 3 Sessions\r\n\r\nCTA : Book Your FREE Consultation Today!\r\n\r\nClinic Details', 'High', 'Approved', '2026-11-23', 77, NULL, NULL, '2026-11-23 07:39:09', 'single', 0, 0, 77),
(447, 16, 74, 'AI REELS', 'Ai reels on different procedures', 'Medium', 'Paused', '2026-11-24', 71, NULL, NULL, '2026-11-23 09:04:39', 'single', 0, 0, 71),
(448, 18, 75, 'reel covers', 'complete all reel covers', 'Medium', 'Approved', '2026-11-23', 71, NULL, NULL, '2026-11-23 09:08:07', 'single', 0, 0, 71),
(449, 8, 76, 'reel cover', 'recent reel', 'Medium', 'Paused', '2026-11-23', 71, NULL, NULL, '2026-11-23 09:22:14', 'single', 0, 0, 71),
(450, 5, 75, 'post design', 'complete posts from the content plan', 'Critical', 'Approved', '2026-11-24', 71, NULL, NULL, '2026-11-23 09:31:59', 'single', 0, 0, 71),
(451, 10, 74, 'edit reels', 'from the content', 'Medium', 'Completed', '2026-11-23', 71, NULL, NULL, '2026-11-23 09:57:53', 'single', 0, 0, 71),
(452, 16, 74, 'Create a regal dental clinic viral reel', 'Create a regal dental clinic viral reel', 'Low', 'Paused', '2026-11-24', 70, NULL, NULL, '2026-11-24 04:48:04', 'single', 0, 0, 70),
(453, 5, 74, 'Create task for azure', 'Create task for azure', 'Medium', 'Approved', '2026-11-24', 70, NULL, NULL, '2026-11-24 04:49:34', 'single', 0, 0, 70),
(454, 16, 75, 'Create a Scalling and Polishing Designs', 'https://drive.google.com/drive/u/2/folders/1m7eTEuuD0Ejdt2dA_UUr5zGVYQmsV_SU', 'Medium', 'Approved', '2026-11-24', 70, NULL, NULL, '2026-11-24 04:52:40', 'single', 0, 0, 70),
(456, 27, 76, 'Create a Zsoul Design', 'Create a Zsoul Design\r\nhttps://drive.google.com/drive/folders/1I8yaBB_YqQr57eKuRGR6r9hBvQatB5-1', 'Medium', 'Approved', '2026-11-24', 70, NULL, NULL, '2026-11-24 05:22:56', 'single', 0, 0, 70),
(457, 27, 76, 'zsoule cover', 'Master size: 1920 x 1080 px (16:9). Every channel version is cropped from this file, so keep the key elements in the center.\r\nBackground: Deep dark base in [dark background #hex], with a soft gradient moving from [brand color 1] at the lower left to [brand color 2] at the upper right.\r\nVisual element: A single, slow-flowing line of light that sweeps across the frame from left to right, then settles into a calm curve near the right side. It echoes the \"Pulse\" and \"Signature\" posts, so the series connects.\r\nSecondary visual: A faint, low-opacity grid of small dots behind the gradient, suggesting structure and order. Keep it under 15% opacity so it stays in the background.\r\nLogo: The ZSOULE mark, sized about 12% of the frame height, placed in the upper left.\r\nWordmark: \"ZSOULE\" in the headline font, set large, in the center-left third.\r\nText line: \"Everything your business needs, in one place.\" in the body font, placed directly under the wordmark, in light color. Keep it to one line.\r\nSafe zone: Keep all text and the logo within the center 70% of the frame, so nothing gets cut off when cropped.', 'Medium', 'Approved', '2026-11-24', 69, NULL, NULL, '2026-11-24 05:41:02', 'single', 0, 0, 69),
(458, 17, 77, 'ads active', 'i8 clinic \r\n\r\nnew creative on hair removal service for', 'Medium', 'Completed', '2026-11-24', 69, NULL, NULL, '2026-11-24 05:45:07', 'single', 0, 0, 69),
(459, 18, 77, 'ads camp', '3 ads plan for pre laucnhing bookings \r\nwith strong cta in headline \r\n\r\n1 creative, 1,2 videos , 1 carousal on different treatment', 'Medium', 'Completed', '2026-11-24', 69, NULL, NULL, '2026-11-24 05:49:19', 'single', 0, 0, 69),
(460, 5, 77, 'azure physio therapy and behaviour', 'follow instructions', 'Critical', 'Completed', '2026-11-24', 69, NULL, NULL, '2026-11-24 05:50:50', 'single', 0, 0, 69),
(461, 18, 76, 'Ad Design for Skin Radiance', 'Headline : The Wait Is Almost Over! \r\n\r\nYour New Destination for Skin & Beauty Treatments Is Here!\r\n\r\nBe Among the First to Celebrate Our Launch With\r\nOffer : 50% OFF on Advance Bookings\r\n\r\nHighlight this : Limited Pre-Booking Slots Available.\r\n\r\nCTA : Book Your FREE Consultation Now!\r\n\r\n\r\nAdd clinical details (Logo, Location, Number)', 'High', 'Approved', '2026-11-24', 77, NULL, NULL, '2026-11-24 06:28:31', 'single', 0, 0, 77),
(462, 20, 77, 'coaching', 'Share coaching funnel ads for dubai based coach \r\npricing strategy and marketing \r\nleads gen plan with ads and social media \r\n\r\nContent marketing funnel, strategy that bring leads and also for ads \r\n\r\nhttps://www.facebook.com/profile.php?id=61556069196654\r\nhttps://www.instagram.com/trainbyali', 'Critical', 'Completed', '2026-11-24', 69, NULL, NULL, '2026-11-24 06:49:32', 'single', 0, 0, 69),
(463, 17, 76, 'Announcement Ad Design - Celestial', 'Headline : HELLO, WE HAVE SOME EXCITING NEWS!\r\nText Below Headline : Hair Free Skin is Now More Affordable \r\nOffer : Full Body Laser Hair Removal at JUST RS. 8,000! Per Session\r\nQuestion just above CTA : Want to Know More?\r\nCTA : Book Your FREE Consultation Now!\r\n\r\nAdd clinical details (Logo, Location, Number)', 'High', 'Approved', '2026-11-24', 77, NULL, NULL, '2026-11-24 07:07:46', 'single', 0, 0, 77),
(464, 6, 74, 'Create design for dr sufyan', 'https://www.instagram.com/reels/DflL1DRCcfT/', 'Medium', 'Approved', '2026-11-24', 70, NULL, NULL, '2026-11-24 07:36:02', 'single', 0, 0, 70),
(466, 9, 76, 'Create after and Before for hma', 'https://drive.google.com/drive/folders/12levcDbqWW8Vz2x-pShjSpUEh2U6Li1g', 'Medium', 'Approved', '2026-11-25', 70, NULL, NULL, '2026-11-25 05:03:40', 'single', 0, 0, 70),
(467, 15, 76, 'Create Desings for Sunrise', 'Sunrise', 'Medium', 'Approved', '2026-11-25', 70, NULL, NULL, '2026-11-25 05:04:24', 'single', 0, 0, 70),
(468, 9, 74, 'Create a Video for Hma 25 Nov', 'https://drive.google.com/drive/folders/12levcDbqWW8Vz2x-pShjSpUEh2U6Li1g', 'Medium', 'Paused', '2026-11-25', 70, NULL, NULL, '2026-11-25 05:05:03', 'single', 0, 0, 70),
(469, 6, 76, 'Create design for dr sufyan', 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', 'Medium', 'Approved', '2026-11-25', 70, NULL, NULL, '2026-11-25 05:18:00', 'single', 0, 0, 70),
(470, 27, 79, 'posting content', '10 posts for next 5 days shedule and update dp cover and profile social handles with bio and other details imp', 'Critical', 'Approved', '2026-11-25', 69, NULL, NULL, '2026-11-25 06:16:34', 'single', 0, 0, 71),
(471, 20, 76, 'Ad Post - Train By Ali', 'Text Above Headline : REPs LEVEL 3 \r\nHeadline : CERTIFIED PERSONAL TRAINER\r\nText Just Below Headline : Fitness That Changes Lives.\r\n\r\nOFFER : (Registration Free too)\r\nRegister Today to Get \r\nTWO FREE SESSIONS \r\nPERSONAL DIET PLAN \r\n\r\nCTA : \r\nBOOK YOUR FREE CONSULTATION TODAY\r\n\r\nAdd Trainer Personal Image.\r\nAdd Gym Background \r\n\r\nTrainer Fb Page : https://www.facebook.com/profile.php?id=61556069196654\r\nTrainer Insta Profile : https://www.instagram.com/trainbyali\r\n\r\nTrainer Picture : https://www.instagram.com/p/BzsVNmjp_fQ/?knvt=MWF6d2Q0NDVzeXhtZA==\r\n\r\nContact Number : +971 55 590 0515\r\nName : Train By Ali', 'High', 'Approved', '2026-11-25', 85, NULL, NULL, '2026-11-25 06:23:45', 'single', 0, 0, 85),
(472, 20, 79, 'the premium clinic', 'https://docs.google.com/document/d/12F8reDM_qye9X3a1u_Lgn_b5tc1Htz4aJbBhyb5e6XU/edit?usp=sharing\r\n\r\n9 graphics post and 6 reels ideas and scripts hooks needed\r\n\r\n\r\nhttps://docs.google.com/document/d/1E1iotiLfLm6-sTUdZmtnMHut38zoxo5E8pR23ErWjSk/edit?usp=sharing', 'Medium', 'Completed', '2026-11-30', 69, NULL, NULL, '2026-11-25 08:25:22', 'single', 0, 0, 71),
(473, 23, 79, 'tiktok posting', 'i8 clinic\r\ndental clinic', 'Medium', 'In Progress', '2026-11-25', 69, NULL, NULL, '2026-11-25 09:20:57', 'single', 0, 0, 69),
(474, 23, 74, 'reels remaing', 'reels edits\r\nremaing my reels \r\ndoctor video and trending.', 'Medium', 'Paused', '2026-11-25', 69, NULL, NULL, '2026-11-25 09:26:40', 'single', 0, 0, 69),
(482, 6, 76, 'REEL COVER', 'reel cover of the recent reel', 'Critical', 'Approved', '2026-11-25', 71, NULL, NULL, '2026-11-25 09:29:58', 'single', 0, 0, 71),
(483, 18, 74, 'Create a Skin Radiance Viral Reels 25 Nov', 'Create a Skin Radiance Viral Reels 25 Nov', 'Medium', 'Approved', '2026-11-25', 70, NULL, NULL, '2026-11-25 09:52:01', 'single', 0, 0, 70),
(484, 6, 76, 'Create design for dr sufyan 25 Nov', 'Create design for dr sufyan 25 Nov', 'Medium', 'Approved', '2026-11-25', 70, NULL, NULL, '2026-11-25 09:55:43', 'single', 0, 0, 70),
(485, 17, 76, 'reel covers', 'recently posted reels', 'Critical', 'Completed', '2026-11-25', 71, NULL, NULL, '2026-11-25 10:19:21', 'single', 0, 0, 71),
(486, 9, 74, 'Create Video for Hm', 'https://drive.google.com/drive/folders/18rTM4ckCGeyxx-djfCv-DfFI05mTaa5k\r\nI will provide you the journey of this patient’s treatment\r\nThen you can use this voicenote in the background\r\nWhile showing her pictures\r\nAcne-combination', 'Medium', 'Paused', '2026-11-26', 70, NULL, NULL, '2026-11-26 09:20:12', 'single', 0, 0, 70),
(487, 15, 76, 'post design', 'complete remaining posts from the content plan', 'Medium', 'Completed', '2026-11-30', 71, NULL, NULL, '2026-11-26 09:31:50', 'single', 0, 0, 71),
(488, 16, 74, 'changes in reel', 'TRENDING GTA REEL', 'Medium', 'Completed', '2026-11-26', 71, NULL, NULL, '2026-11-26 09:46:34', 'single', 0, 0, 71),
(489, 17, 74, 'changes in reel', 'hair exosomes reel', 'Medium', 'Completed', '2026-11-27', 71, NULL, NULL, '2026-11-26 10:06:59', 'single', 0, 0, 71),
(490, 17, 74, 'Create a Video for i8', 'https://drive.google.com/drive/u/2/folders/1EHKjaUvzipY5wt7gjQCHijV3ezid4rGF', 'Medium', 'Paused', '2026-11-27', 70, NULL, NULL, '2026-11-26 11:06:41', 'single', 0, 0, 70),
(491, 16, 75, 'Create  a task for regal dental clinic dental reel', 'Create  a task for regal dental clinic dental reel', 'Medium', 'Completed', '2026-11-26', 70, NULL, NULL, '2026-11-26 11:35:37', 'single', 0, 0, 70),
(492, 16, 74, 'one complete procdure and showing all steps  dental treatment No face show', 'one complete procdure and showing all steps \r\ndental treatment No face show\r\nbefore after pic for 3 seconds in start this to this \r\nshowproccess', 'Medium', 'In Progress', '2026-11-30', 70, NULL, NULL, '2026-11-30 04:54:11', 'single', 0, 0, 70),
(493, 28, 74, 'Create a Video for The Pointee', 'Create a Video for The Pointee\r\nhttps://drive.google.com/drive/u/2/folders/1_EP4b_KRonbBbFVohKT24fm435FE7KHP', 'Medium', 'In Progress', '2026-11-30', 70, NULL, NULL, '2026-11-30 04:57:00', 'single', 0, 0, 70),
(494, 28, 75, 'Create a Design for the Pointee', 'https://drive.google.com/drive/u/2/folders/1_EP4b_KRonbBbFVohKT24fm435FE7KHP', 'Medium', 'In Progress', '2026-11-30', 70, NULL, NULL, '2026-11-30 05:09:17', 'single', 0, 0, 70),
(495, 16, 75, 'Create a Before and After for Regal Dental Clinic', 'https://drive.google.com/drive/u/2/folders/1Vd8hSgJEtovF9AzngYOzp0CGk1mh7ySc', 'Medium', 'Completed', '2026-11-30', 70, NULL, NULL, '2026-11-30 05:13:04', 'single', 0, 0, 70),
(496, 29, 76, '9 POST DESIGNS', 'https://docs.google.com/document/d/1z2RXquTQ4Wuve87NEYEUCKTqCrGNMMf94BGhZq9FCgI/edit?usp=sharing', 'Critical', 'Completed', '2026-11-30', 71, NULL, NULL, '2026-11-30 06:47:16', 'single', 0, 0, 71),
(497, 14, 77, 'ads changes', 'coach ads changes need just update location \r\n\r\nAl warqa 1, 2, 3 \r\nNadal Sheba\r\nDubai hills\r\nEmirates hills\r\nJumairah \r\nPalm Jumairah \r\nJlt\r\nDubai marina \r\nMarina JBR\r\nAl barari\r\nMeadows\r\nSprings \r\nJumairah island \r\nAlqouz 1, 2, 3', 'Medium', 'Completed', '2026-11-30', 69, NULL, NULL, '2026-11-30 08:04:58', 'single', 0, 0, 69),
(498, 9, 76, 'Create Designs for Hma', 'https://drive.google.com/drive/folders/18rTM4ckCGeyxx-djfCv-DfFI05mTaa5k', 'Medium', 'Paused', '2026-11-30', 70, NULL, NULL, '2026-11-30 08:38:42', 'single', 0, 0, 70),
(499, 28, 75, '3 POSTS DESIGN', 'SHARED ON  WHATSAPP', 'Critical', 'In Progress', '2026-11-30', 71, NULL, NULL, '2026-11-30 09:18:33', 'single', 0, 0, 71),
(500, 30, 76, '3 POSTS DESIGN', 'SHARED ON  WHATTSAPP', 'Critical', 'Approved', '2026-11-30', 71, NULL, NULL, '2026-11-30 09:19:26', 'single', 0, 0, 71),
(501, 22, 75, 'Ad Design - Aura - New Year', 'Headline : New Year Deals \r\nOffer : 50% Off on All Services \r\n\r\nHair | Nails | Makeup | Massage \r\n\r\nCTA : Book Your Appoitment Now \r\n\r\nLimited Slots Available \r\n\r\nContact Details : \r\n\r\n0314 - 6502308 \r\nLocation : Select One Plaza, F - 11 Markaz, Islamabad', 'Critical', 'Completed', '2026-11-30', 85, NULL, NULL, '2026-11-30 10:08:01', 'single', 0, 0, 85),
(502, 39, 76, 'Create design for Lamha', 'YOUR NEXT LAMHA\r\nSTARTS SOON.\r\nPOST 01\r\nSOMETHING IS TICKING.\r\n\r\nPOST 02\r\nCAN YOU FEEL IT?\r\n\r\nPOST 03\r\nLAMHA.\r\nSOON.', 'Medium', 'Completed', '2026-11-30', 70, NULL, NULL, '2026-11-30 10:09:49', 'single', 0, 0, 71),
(503, 32, 76, 'Create a add For Jugno salon', 'Create a add For Jugno salon', 'Medium', 'Completed', '2026-12-01', 70, NULL, NULL, '2026-12-01 06:34:14', 'single', 0, 0, 70),
(504, 30, 76, 'Create a 6 Post for saira Salaon', 'Create a Design for saira Salaon\r\nhttps://www.instagram.com/p/DOgrl8liAZS/?gwpx=MTM1OGFzc3RoNHc3cA==\r\nhttps://www.instagram.com/p/DfkPoKrAsbV/?avpt=OW5kajdzdzJ0NGU0\r\nhttps://www.instagram.com/p/DSFAKkmE-9H/?jplx=YmhrMTBvcnlrdmc3\r\nhttps://www.instagram.com/p/DcBJx9Oy1gZ/?lqvp=MThkd2UxcDBnaWJn\r\nhttps://www.instagram.com/p/De8RBozvBBW/?evlk=MWdmbDJ3NHp1NmhyNQ==\r\nhttps://www.instagram.com/p/DfzWQ6QIbsL/?bqrl=MXhkYzI5N2w1b3MzeA==', 'Medium', 'Completed', '2026-12-01', 70, NULL, NULL, '2026-12-01 07:03:24', 'single', 0, 0, 70),
(505, 30, 76, 'Create Saira Saloon Facebook Cover', 'Create Saira Saloon Facebook Cover', 'Critical', 'In Progress', '2026-12-01', 70, NULL, NULL, '2026-12-01 07:29:41', 'single', 0, 0, 70),
(506, 29, 76, 'Create 3 post of Prememium', 'Create 3 post of Prememium', 'Low', 'In Progress', '2026-12-01', 70, NULL, NULL, '2026-12-01 09:37:41', 'single', 0, 0, 70);

-- --------------------------------------------------------

--
-- Table structure for table `task_assignees`
--

CREATE TABLE `task_assignees` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `status` enum('Pending','In Progress','Completed','Paused') DEFAULT 'Pending',
  `assigned_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `task_assignments`
--

CREATE TABLE `task_assignments` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `assigned_by` int(11) NOT NULL,
  `assigned_at` timestamp NULL DEFAULT current_timestamp(),
  `status` enum('Assigned','In Progress','Completed','Paused') DEFAULT 'Assigned'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `task_comments`
--

CREATE TABLE `task_comments` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `comment` text NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `task_comments`
--

INSERT INTO `task_comments` (`id`, `task_id`, `user_id`, `comment`, `created_at`) VALUES
(31, 218, 69, 'Images added', '2026-11-03 11:25:21'),
(33, 229, 70, 'ok sir', '2026-11-04 05:32:56'),
(34, 219, 77, 'Areas to consider within approximately 10 km\r\n- I-8: I-8/1, I-8/2, I-8/3, I-8/4 and I-8 Markaz\r\n- Nearby I sectors: I-9 and I-10\r\n- G sectors: G-8, G-9, G-10 and parts of G-11\r\n- H sectors: H-8 and H-9\r\n- F sectors: F-8, F-7 and parts of F-10\r\n- Other nearby areas: Blue Area, Faizabad and Shakrial\r\n\r\n\r\n\r\nAreas to target within approximately 20 km\r\nCategory	Area names\r\nI sectors	I-8/1, I-8/2, I-8/3, I-8/4, I-9, I-10, I-11\r\nG sectors	G-6, G-7, G-8, G-9, G-10, G-11\r\nF sectors	F-6, F-7, F-8, F-10, F-11\r\nH sectors	H-8, H-9, H-10, H-11, H-12\r\nCentral Islamabad	Blue Area, Faisal Avenue, Zero Point\r\nRawalpindi	Saddar, Satellite Town, Shakrial, selected nearby residential areas\r\nHousing societies	DHA Phase 2, parts of Bahria Town, Gulberg Greens', '2026-11-05 10:31:44'),
(35, 256, 77, 'Change price from 25,000 to 22,000', '2026-11-06 09:53:43');

-- --------------------------------------------------------

--
-- Table structure for table `task_files`
--

CREATE TABLE `task_files` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `uploaded_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `task_files`
--

INSERT INTO `task_files` (`id`, `task_id`, `file_path`, `uploaded_by`, `created_at`) VALUES
(116, 200, 'uploads/tasks/a2185f9b6a7e8380c7ab1079_Private._Personal._Polished_Design.jpg', 75, '2026-11-02 10:08:01'),
(118, 200, 'uploads/tasks/9ec2d0534ea51f0d36893a78_Structure_Is_the_Secret.jpg', 75, '2026-11-02 10:08:02'),
(119, 200, 'uploads/tasks/a691086ba6b4d058c443ab71_Whate_is_apex.jpg', 75, '2026-11-02 10:08:02'),
(120, 200, 'uploads/tasks/526909c998fd3ccf2e80d4cd_Which_Service_Is_Right_for_You.jpg', 75, '2026-11-02 10:08:02'),
(123, 200, 'uploads/tasks/19677bfd459cb7a431e7b0dd_Red_With_a_Winter_Glow.jpg', 75, '2026-11-02 10:35:42'),
(126, 216, './uploads/tasks/1793694539_6ae99b4b76211_AzureComingsoon.jpeg', 70, '2026-11-03 08:28:59'),
(127, 210, './uploads/tasks/1793701189_6ae9b54599038_Post 5 Inside the clinic.jpg', 75, '2026-11-03 10:19:49'),
(128, 210, './uploads/tasks/1793701189_6ae9b5459b7af_Post 6 Braces.jpg', 75, '2026-11-03 10:19:49'),
(129, 210, './uploads/tasks/1793701189_6ae9b5459d937_Post 7 Scaling and polishing.jpg', 75, '2026-11-03 10:19:49'),
(130, 210, './uploads/tasks/1793701189_6ae9b545a0c75_Post 8 Dental implants.jpg', 75, '2026-11-03 10:19:49'),
(131, 210, './uploads/tasks/1793701189_6ae9b545a46e5_Post 9 Daily oral care.jpg', 75, '2026-11-03 10:19:49'),
(132, 210, './uploads/tasks/1793701189_6ae9b545a8273_Teeth whitening.jpg', 75, '2026-11-03 10:19:49'),
(133, 218, './uploads/tasks/1793705089_6ae9c48129608_WhatsApp Image 2026-11-03 at 4.11.31 PM (1).jpeg', 69, '2026-11-03 11:24:49'),
(134, 218, './uploads/tasks/1793705089_6ae9c48129957_WhatsApp Image 2026-11-03 at 4.11.31 PM.jpeg', 69, '2026-11-03 11:24:49'),
(136, 215, './uploads/tasks/1793708882_6ae9d352306a4_We are hiring.jpg', 75, '2026-11-03 12:28:02'),
(137, 216, './uploads/tasks/1793711600_6ae9ddf0b981d_Comming Soon.jpg', 75, '2026-11-03 13:13:20'),
(138, 224, './uploads/tasks/1793767372_6aeab7cc2e912_Dr. Nabila Salon Collaboration Opportunity (2).png', 69, '2026-11-04 04:42:52'),
(140, 223, './uploads/tasks/1793774762_6aead4aab3fc2_Comming Soon 1.jpg', 75, '2026-11-04 06:46:02'),
(141, 223, './uploads/tasks/1793774762_6aead4aab6114_Comming Soon 2.jpg', 75, '2026-11-04 06:46:02'),
(142, 223, './uploads/tasks/1793774762_6aead4aab9b90_Comming Soon 3.jpg', 75, '2026-11-04 06:46:02'),
(144, 223, './uploads/tasks/1793779273_6aeae6496781e_Coming Soon 4.jpg', 75, '2026-11-04 08:01:13'),
(148, 225, './uploads/tasks/1793796076_6aeb27ec58ebb_Dental Implant Urdu.jpg', 75, '2026-11-04 12:41:16'),
(149, 225, './uploads/tasks/1793796076_6aeb27ec5b3dd_Dental Implant.jpg', 75, '2026-11-04 12:41:16'),
(150, 225, './uploads/tasks/1793796076_6aeb27ec5d576_Zirconium Crown.jpg', 75, '2026-11-04 12:41:16'),
(151, 245, './uploads/tasks/1793796509_6aeb299dd2e8e_Highlits Cover.jpg', 75, '2026-11-04 12:48:29'),
(154, 221, './uploads/tasks/1793878641_6aec6a715fb91_Design 3.jpg', 75, '2026-11-05 11:37:21'),
(156, 249, './uploads/tasks/1793883183_6aec7c2fcda81_Celestial Services Plan.pdf', 77, '2026-11-05 12:53:03'),
(158, 250, './uploads/tasks/1793956992_6aed9c8000eae_Design English.jpg', 75, '2026-11-06 09:23:12'),
(159, 250, './uploads/tasks/1793956992_6aed9c8015c25_design urdu.jpg', 75, '2026-11-06 09:23:12'),
(160, 250, './uploads/tasks/1793956992_6aed9c8058a73_Glow Skin English.jpg', 75, '2026-11-06 09:23:12'),
(161, 250, './uploads/tasks/1793956992_6aed9c80bd767_Glow Skin.jpg', 75, '2026-11-06 09:23:12'),
(163, 256, 'uploads/tasks/5a66867042b7ec3a921f82b6_1793958573_6aeda2ad277b1_WhatsApp_Image_2026-10-26_at_5.23.55_PM_2_.jpeg', 77, '2026-11-06 09:53:27'),
(164, 257, './uploads/tasks/1793958984_6aeda4488f37c_Three ads.jpeg', 70, '2026-11-06 09:56:24'),
(165, 255, './uploads/tasks/1793959124_6aeda4d478965_Thuminals.jpg', 75, '2026-11-06 09:58:44'),
(166, 257, './uploads/tasks/1793959396_6aeda5e4cb5b8_Three ads.jpg', 75, '2026-11-06 10:03:16'),
(167, 256, 'uploads/tasks/eb2eb382f8e522c725a049b2_PriceChange.jpg', 70, '2026-11-06 10:17:12'),
(168, 259, './uploads/tasks/1793964139_6aedb86bd16e5_WhatsApp Image 2026-11-06 at 3.06.16 PM.jpeg', 69, '2026-11-06 11:22:19'),
(175, 262, './uploads/tasks/1793965998_6aedbfae930e2_removal.jpeg', 70, '2026-11-06 11:53:18'),
(176, 220, './uploads/tasks/1793968386_6aedc90236d9d_Redesign 2.jpg', 75, '2026-11-06 12:33:06'),
(177, 220, './uploads/tasks/1793968386_6aedc90238a5d_Redesign 3.jpg', 75, '2026-11-06 12:33:06'),
(178, 220, './uploads/tasks/1793968386_6aedc9023a659_Redesign 4.jpg', 75, '2026-11-06 12:33:06'),
(179, 220, './uploads/tasks/1793968386_6aedc9023c334_Redesign 5.jpg', 75, '2026-11-06 12:33:06'),
(181, 240, './uploads/tasks/1793969644_6aedcdec4fba3_Weeading Season.jpg', 75, '2026-11-06 12:54:04'),
(182, 221, './uploads/tasks/1793970659_6aedd1e30303e_Design 1.jpg', 75, '2026-11-06 13:10:59'),
(183, 221, './uploads/tasks/1793970659_6aedd1e305240_Design 2.jpg', 75, '2026-11-06 13:10:59'),
(186, 270, './uploads/tasks/1794206333_6af16a7d6168d_Sunrise Post 1.jpg', 76, '2026-11-09 06:38:53'),
(187, 261, './uploads/tasks/1794206417_6af16ad1ef114_design.jpg', 75, '2026-11-09 06:40:17'),
(189, 270, './uploads/tasks/1794207090_6af16d72e920f_Sunrise Post 3.jpg', 76, '2026-11-09 06:51:30'),
(191, 270, './uploads/tasks/1794207707_6af16fdbee225_Sunrise Post 2.jpg', 76, '2026-11-09 07:01:47'),
(192, 266, './uploads/tasks/1794208788_6af1741494dbc_Small cavity, big difference.jpg', 75, '2026-11-09 07:19:48'),
(193, 266, './uploads/tasks/1794208788_6af1741496ffd_the artist reel cover.jpg', 75, '2026-11-09 07:19:48'),
(195, 272, './uploads/tasks/1794208877_6af1746dce5a8_the artist reel cover.jpg', 75, '2026-11-09 07:21:17'),
(196, 249, 'uploads/tasks/86e79027f5ba8be4a714c790_DSC01353.jpeg', 77, '2026-11-09 07:28:07'),
(197, 249, 'uploads/tasks/1ea49ec8950ad55b4ab469fd_DSC01415.jpeg', 77, '2026-11-09 07:28:07'),
(198, 271, './uploads/tasks/1794209497_6af176d9f0b32_Calestial Reel Cover 1.jpg', 76, '2026-11-09 07:31:37'),
(203, 271, './uploads/tasks/1794210130_6af179521b6dd_Calestial Reel Cover 2.jpg', 76, '2026-11-09 07:42:10'),
(204, 271, './uploads/tasks/1794210498_6af17ac280fb0_Calestial Reel Cover 3.jpg', 76, '2026-11-09 07:48:18'),
(205, 271, './uploads/tasks/1794210930_6af17c72b8f28_Calestial Reel Cover 4.jpg', 76, '2026-11-09 07:55:30'),
(206, 271, './uploads/tasks/1794211229_6af17d9dc0a0f_Calestial Reel Cover 5.jpg', 76, '2026-11-09 08:00:29'),
(207, 271, './uploads/tasks/1794211714_6af17f8261bad_Calestial Reel Cover 6.jpg', 76, '2026-11-09 08:08:34'),
(208, 271, './uploads/tasks/1794212144_6af18130b956c_Calestial Reel Cover 7.jpg', 76, '2026-11-09 08:15:44'),
(209, 271, './uploads/tasks/1794212970_6af1846ac66d7_Calestial Reel Cover 8.jpg', 76, '2026-11-09 08:29:30'),
(210, 287, './uploads/tasks/1794215963_6af1901b187c8_1794210130_6af179521b6dd_Calestial Reel Cover 2.jpg', 71, '2026-11-09 09:19:23'),
(211, 278, './uploads/tasks/1794216553_6af19269d237c_Calestial Post 1.jpg', 76, '2026-11-09 09:29:13'),
(217, 280, './uploads/tasks/1794218130_6af1989271764_1.jpg', 76, '2026-11-09 09:55:30'),
(218, 280, './uploads/tasks/1794218130_6af1989273978_2.jpg', 76, '2026-11-09 09:55:30'),
(219, 280, './uploads/tasks/1794218130_6af19892764a2_3.jpg', 76, '2026-11-09 09:55:30'),
(220, 280, './uploads/tasks/1794218130_6af1989278368_4.jpg', 76, '2026-11-09 09:55:30'),
(221, 280, './uploads/tasks/1794218130_6af198927a146_5.jpg', 76, '2026-11-09 09:55:30'),
(222, 280, './uploads/tasks/1794218130_6af198927beae_6.jpg', 76, '2026-11-09 09:55:30'),
(223, 280, './uploads/tasks/1794218130_6af198927dd6d_7.jpg', 76, '2026-11-09 09:55:30'),
(224, 280, './uploads/tasks/1794218130_6af198927fa97_8.jpg', 76, '2026-11-09 09:55:30'),
(225, 280, './uploads/tasks/1794218130_6af1989281a60_9.jpg', 76, '2026-11-09 09:55:30'),
(226, 280, './uploads/tasks/1794218130_6af19892838d0_10.jpg', 76, '2026-11-09 09:55:30'),
(227, 280, './uploads/tasks/1794218130_6af1989287520_11.jpg', 76, '2026-11-09 09:55:30'),
(228, 280, './uploads/tasks/1794218130_6af198928aeab_12.jpg', 76, '2026-11-09 09:55:30'),
(229, 280, './uploads/tasks/1794218130_6af198928cd9b_13.jpg', 76, '2026-11-09 09:55:30'),
(230, 280, './uploads/tasks/1794218130_6af198928ed41_14.jpg', 76, '2026-11-09 09:55:30'),
(235, 293, './uploads/tasks/1794218859_6af19b6bebeb2_WhatsApp Image 2026-11-09 at 2.14.01 PM.jpeg', 69, '2026-11-09 10:07:39'),
(236, 286, './uploads/tasks/1794218933_6af19bb5c40d4_1.jpg', 76, '2026-11-09 10:08:53'),
(237, 286, './uploads/tasks/1794218933_6af19bb5c63dc_2.jpg', 76, '2026-11-09 10:08:53'),
(238, 286, './uploads/tasks/1794218933_6af19bb5ca31d_3.jpg', 76, '2026-11-09 10:08:53'),
(239, 294, './uploads/tasks/1794219069_6af19c3dec789_design.jpg', 77, '2026-11-09 10:11:09'),
(240, 284, './uploads/tasks/1794219247_6af19ceff0a80_IV Drip - Full Glow.jpg', 77, '2026-11-09 10:14:07'),
(241, 284, './uploads/tasks/1794219247_6af19ceff3169_IV Drip - Low Glow.jpg', 77, '2026-11-09 10:14:07'),
(247, 272, './uploads/tasks/1794220326_6af1a1262f7fd_Chipped tooth Fixed in minutes.jpg', 75, '2026-11-09 10:32:06'),
(248, 272, './uploads/tasks/1794220416_6af1a18065be0_Small cavity, big difference.jpg', 75, '2026-11-09 10:33:36'),
(249, 279, './uploads/tasks/1794220612_6af1a244a778e_HMA Reel Cover 2.jpg', 76, '2026-11-09 10:36:52'),
(250, 279, './uploads/tasks/1794220612_6af1a244a9f89_HMA Reel Cover 3.jpg', 76, '2026-11-09 10:36:52'),
(251, 279, './uploads/tasks/1794220612_6af1a244ac793_HMA Reel Cover 4.jpg', 76, '2026-11-09 10:36:52'),
(252, 279, './uploads/tasks/1794220612_6af1a244af54d_HMA Reel Cover 5.jpg', 76, '2026-11-09 10:36:52'),
(253, 287, './uploads/tasks/1794220813_6af1a30dc5e62_Calestial Reel Cover 2.jpg', 76, '2026-11-09 10:40:13'),
(259, 273, './uploads/tasks/1794226119_6af1b7c703d8a_Dental Implant.jpg', 75, '2026-11-09 12:08:39'),
(260, 273, './uploads/tasks/1794226119_6af1b7c7066b6_FILLING.jpg', 75, '2026-11-09 12:08:39'),
(261, 273, './uploads/tasks/1794226119_6af1b7c708761_GAP CLOSING.jpg', 75, '2026-11-09 12:08:39'),
(262, 273, './uploads/tasks/1794226119_6af1b7c70ac05_Highlits Cover.jpg', 75, '2026-11-09 12:08:39'),
(263, 273, './uploads/tasks/1794226119_6af1b7c70e8da_SMILE TRANSFORMATION.jpg', 75, '2026-11-09 12:08:39'),
(265, 301, './uploads/tasks/1794289154_6af2ae024e89e_Before - After - IV.jpg', 77, '2026-11-10 05:39:14'),
(266, 301, './uploads/tasks/1794289154_6af2ae024ebc7_IV Therapy for Glowing Skin.PNG', 77, '2026-11-10 05:39:14'),
(269, 285, './uploads/tasks/1794293028_6af2bd24b38b5_Calestial Reel Cover 9.jpg', 76, '2026-11-10 06:43:48'),
(270, 285, './uploads/tasks/1794293224_6af2bde8d0225_Calestial Reel Cover 10.jpg', 76, '2026-11-10 06:47:04'),
(271, 285, './uploads/tasks/1794293925_6af2c0a598dc6_Calestial Reel Cover 11.jpg', 76, '2026-11-10 06:58:45'),
(272, 285, './uploads/tasks/1794294395_6af2c27b7fb76_Calestial Reel Cover 12.jpg', 76, '2026-11-10 07:06:35'),
(273, 296, './uploads/tasks/1794295279_6af2c5ef738fa_HMA Reel Cover 6.jpg', 76, '2026-11-10 07:21:19'),
(274, 296, './uploads/tasks/1794295279_6af2c5ef75de3_HMA Reel Cover 7.jpg', 76, '2026-11-10 07:21:19'),
(275, 296, './uploads/tasks/1794295547_6af2c6fb2a722_HMA Reel Cover 8.jpg', 76, '2026-11-10 07:25:47'),
(276, 296, './uploads/tasks/1794296123_6af2c93bee0cc_HMA Reel Cover 9.jpg', 76, '2026-11-10 07:35:23'),
(277, 296, './uploads/tasks/1794296123_6af2c93bf11e9_HMA Reel Cover 10.jpg', 76, '2026-11-10 07:35:23'),
(279, 220, './uploads/tasks/1794298886_6af2d406e6fae_HMA-Carousal-2_01.jpg', 76, '2026-11-10 08:21:26'),
(280, 220, './uploads/tasks/1794298886_6af2d406e934a_HMA-Carousal-2_06.jpg', 76, '2026-11-10 08:21:26'),
(281, 297, './uploads/tasks/1794302214_6af2e10651a4e_Marketing by Shami Post 1.jpg', 76, '2026-11-10 09:16:54'),
(282, 297, './uploads/tasks/1794302214_6af2e106539fa_Marketing by Shami Post 2.jpg', 76, '2026-11-10 09:16:54'),
(283, 297, './uploads/tasks/1794302214_6af2e106558cd_Marketing by Shami Post 3.jpg', 76, '2026-11-10 09:16:54'),
(285, 301, './uploads/tasks/1794304832_6af2eb400bc86_Ivi drip.jpg', 75, '2026-11-10 10:00:32'),
(286, 315, './uploads/tasks/1794307050_6af2f3eae6d91_poster.png', 70, '2026-11-10 10:37:30'),
(287, 309, './uploads/tasks/1794307609_6af2f619af20c_HMA-Carousal-4_01.jpg', 76, '2026-11-10 10:46:49'),
(288, 309, './uploads/tasks/1794307609_6af2f619b15fd_HMA-Carousal-4_02.jpg', 76, '2026-11-10 10:46:49'),
(289, 309, './uploads/tasks/1794307609_6af2f619b3919_HMA-Carousal-4_03.jpg', 76, '2026-11-10 10:46:49'),
(290, 309, './uploads/tasks/1794307609_6af2f619b59a9_HMA-Carousal-4_04.jpg', 76, '2026-11-10 10:46:49'),
(291, 309, './uploads/tasks/1794307609_6af2f619b7a0f_HMA-Carousal-4_05.jpg', 76, '2026-11-10 10:46:49'),
(292, 312, './uploads/tasks/1794308713_6af2fa6924e36_Dr-Nabila-Carousal-1_01.jpg', 76, '2026-11-10 11:05:13'),
(293, 312, './uploads/tasks/1794308713_6af2fa6927229_Dr-Nabila-Carousal-1_02.jpg', 76, '2026-11-10 11:05:13'),
(294, 312, './uploads/tasks/1794308713_6af2fa6929533_Dr-Nabila-Carousal-1_03.jpg', 76, '2026-11-10 11:05:13'),
(295, 310, './uploads/tasks/1794309770_6af2fe8a1a6ee_Calestial Post 2.jpg', 76, '2026-11-10 11:22:50'),
(298, 319, './uploads/tasks/1794314627_6af31183e950e_a3.jpeg', 70, '2026-11-10 12:43:47'),
(299, 319, './uploads/tasks/1794314627_6af31183e985c_a2.jpeg', 70, '2026-11-10 12:43:47'),
(300, 319, './uploads/tasks/1794314627_6af31183e9a7f_a1.jpeg', 70, '2026-11-10 12:43:47'),
(301, 305, './uploads/tasks/1794374158_6af3fa0ec245f_Dr Nabila Post 2.jpg', 76, '2026-11-11 05:15:58'),
(302, 319, './uploads/tasks/1794375525_6af3ff65d587a_Welcome.jpg', 75, '2026-11-11 05:38:45'),
(303, 306, './uploads/tasks/1794377443_6af406e3b3dbc_Sufyan-Carosual-3_01.jpg', 76, '2026-11-11 06:10:43'),
(304, 306, './uploads/tasks/1794377443_6af406e3bc14b_Sufyan-Carosual-3_02.jpg', 76, '2026-11-11 06:10:43'),
(305, 306, './uploads/tasks/1794377443_6af406e3cb84d_Sufyan-Carosual-3_03.jpg', 76, '2026-11-11 06:10:43'),
(306, 306, './uploads/tasks/1794377443_6af406e3dd487_Sufyan-Carosual-3_04.jpg', 76, '2026-11-11 06:10:43'),
(307, 306, './uploads/tasks/1794377443_6af406e3e06d1_Sufyan-Carosual-3_05.jpg', 76, '2026-11-11 06:10:43'),
(309, 315, './uploads/tasks/1794384284_6af4219c33f9e_We are hiring.png', 75, '2026-11-11 08:04:44'),
(310, 308, './uploads/tasks/1794384887_6af423f770a3a_Sufyan-Carosual-4_01.jpg', 76, '2026-11-11 08:14:47'),
(311, 308, './uploads/tasks/1794384887_6af423f773122_Sufyan-Carosual-4_02.jpg', 76, '2026-11-11 08:14:47'),
(312, 317, './uploads/tasks/1794388445_6af431dd217ea_Aboutme.jpg', 76, '2026-11-11 09:14:05'),
(313, 317, './uploads/tasks/1794388445_6af431dd23525_AmiEyes.jpg', 76, '2026-11-11 09:14:05'),
(314, 317, './uploads/tasks/1794388445_6af431dd252c3_Exosomes.jpg', 76, '2026-11-11 09:14:05'),
(315, 317, './uploads/tasks/1794388445_6af431dd27381_Gluta IV.jpg', 76, '2026-11-11 09:14:05'),
(316, 317, './uploads/tasks/1794388445_6af431dd296c4_Lemon Bottle.jpg', 76, '2026-11-11 09:14:05'),
(317, 317, './uploads/tasks/1794388445_6af431dd2b688_MicroNeedling.jpg', 76, '2026-11-11 09:14:05'),
(318, 317, './uploads/tasks/1794388445_6af431dd2da05_RF Needling.jpg', 76, '2026-11-11 09:14:05'),
(319, 316, './uploads/tasks/1794389371_6af4357b39d67_Dr Nabila Reel Cover 1.jpg', 76, '2026-11-11 09:29:31'),
(320, 316, './uploads/tasks/1794389371_6af4357b3c1bc_Dr Nabila Reel Cover 2.jpg', 76, '2026-11-11 09:29:31'),
(321, 316, './uploads/tasks/1794390630_6af43a667a6c3_Dr Nabila Reel Cover 3.jpg', 76, '2026-11-11 09:50:30'),
(322, 316, './uploads/tasks/1794390630_6af43a667ca7c_Dr Nabila Reel Cover 4.jpg', 76, '2026-11-11 09:50:30'),
(323, 316, './uploads/tasks/1794390651_6af43a7bcb86d_Dr Nabila Reel Cover 5.jpg', 76, '2026-11-11 09:50:51'),
(324, 317, './uploads/tasks/1794390963_6af43bb30a297_BTS.jpg', 76, '2026-11-11 09:56:03'),
(325, 317, './uploads/tasks/1794391023_6af43bef4fba3_Hifu.jpg', 76, '2026-11-11 09:57:03'),
(326, 317, './uploads/tasks/1794391136_6af43c6090853_Mole Removal.jpg', 76, '2026-11-11 09:58:56'),
(327, 317, './uploads/tasks/1794391274_6af43cea5dddc_Azadi Deal.jpg', 76, '2026-11-11 10:01:14'),
(328, 317, './uploads/tasks/1794391324_6af43d1c88090_Fake.jpg', 76, '2026-11-11 10:02:04'),
(329, 317, './uploads/tasks/1794391440_6af43d908bb3e_Biorepeel.jpg', 76, '2026-11-11 10:04:00'),
(330, 317, './uploads/tasks/1794391558_6af43e0666eec_Before & After.jpg', 76, '2026-11-11 10:05:58'),
(331, 317, './uploads/tasks/1794391662_6af43e6e8057c_You need to know.jpg', 76, '2026-11-11 10:07:42'),
(332, 317, './uploads/tasks/1794391715_6af43ea33f19d_Treatments.jpg', 76, '2026-11-11 10:08:35'),
(333, 317, './uploads/tasks/1794391797_6af43ef5b35fd_Offers.jpg', 76, '2026-11-11 10:09:57'),
(334, 317, './uploads/tasks/1794391855_6af43f2fbf7d2_Reviews.jpg', 76, '2026-11-11 10:10:55'),
(335, 322, './uploads/tasks/1794392307_6af440f3d042f_15.jpg', 76, '2026-11-11 10:18:27'),
(336, 322, './uploads/tasks/1794392307_6af440f3d2657_16.jpg', 76, '2026-11-11 10:18:27'),
(337, 322, './uploads/tasks/1794392307_6af440f3d41cf_17.jpg', 76, '2026-11-11 10:18:27'),
(338, 322, './uploads/tasks/1794392307_6af440f3d60e0_18.jpg', 76, '2026-11-11 10:18:27'),
(339, 322, './uploads/tasks/1794392307_6af440f3d7b4d_19.jpg', 76, '2026-11-11 10:18:27'),
(340, 322, './uploads/tasks/1794392307_6af440f3d958a_20.jpg', 76, '2026-11-11 10:18:27'),
(341, 322, './uploads/tasks/1794392307_6af440f3dc991_21.jpg', 76, '2026-11-11 10:18:27'),
(342, 322, './uploads/tasks/1794392307_6af440f3de531_22.jpg', 76, '2026-11-11 10:18:27'),
(343, 322, './uploads/tasks/1794392307_6af440f3e01c3_23.jpg', 76, '2026-11-11 10:18:27'),
(344, 321, './uploads/tasks/1794394585_6af449d98181f_Welcome 2.jpg', 75, '2026-11-11 10:56:25'),
(345, 321, './uploads/tasks/1794394585_6af449d9838a9_Welcome 3.jpg', 75, '2026-11-11 10:56:25'),
(346, 315, './uploads/tasks/1794398498_6af45922f3ce9_We are hiring 2.png', 75, '2026-11-11 12:01:38'),
(350, 325, './uploads/tasks/1794548220_6af6a1fcd1ed5_Opening Soon 1.jpg', 75, '2026-11-13 05:37:00'),
(351, 325, './uploads/tasks/1794548220_6af6a1fcd4348_Opening Sooon 2.jpg', 75, '2026-11-13 05:37:00'),
(352, 338, './uploads/tasks/1794550184_6af6a9a89fd3f_Sunrise Post 4.jpg', 76, '2026-11-13 06:09:44'),
(353, 338, './uploads/tasks/1794550184_6af6a9a8a1cfc_Sunrise Post 5.jpg', 76, '2026-11-13 06:09:44'),
(354, 338, './uploads/tasks/1794550184_6af6a9a8a3b98_Sunrise Post 6.jpg', 76, '2026-11-13 06:09:44'),
(355, 339, './uploads/tasks/1794550659_6af6ab83b0a3f_Before After - Lips Filler.jpg', 77, '2026-11-13 06:17:39'),
(356, 326, './uploads/tasks/1794551239_6af6adc79e9c1_Celestial Radiance Aesthetics Post 12.jpg', 76, '2026-11-13 06:27:19'),
(357, 339, './uploads/tasks/1794551985_6af6b0b1ce1be_Azure Post 1.jpg', 76, '2026-11-13 06:39:45'),
(359, 343, './uploads/tasks/1794553977_6af6b87981e65_Before After - Jawline Thread lift.jpg', 77, '2026-11-13 07:12:57'),
(360, 340, './uploads/tasks/1794554179_6af6b943c6b48_HMA-Carousal-5_01.jpg', 76, '2026-11-13 07:16:19'),
(361, 340, './uploads/tasks/1794554179_6af6b943c8c94_HMA-Carousal-5_02.jpg', 76, '2026-11-13 07:16:19'),
(362, 340, './uploads/tasks/1794554179_6af6b943ca8e3_HMA-Carousal-5_03.jpg', 76, '2026-11-13 07:16:19'),
(364, 343, './uploads/tasks/1794555460_6af6be440ecef_Azure Post 2.jpg', 76, '2026-11-13 07:37:40'),
(365, 324, './uploads/tasks/1794556193_6af6c121a62e5_Post Idea Look Closer slide 1.jpg', 75, '2026-11-13 07:49:53'),
(366, 324, './uploads/tasks/1794556193_6af6c121a8120_Post Idea Look Closer slide 2.jpg', 75, '2026-11-13 07:49:53'),
(367, 324, './uploads/tasks/1794556193_6af6c121a9f3f_Post Idea Look Closer slide 3.jpg', 75, '2026-11-13 07:49:53'),
(368, 345, './uploads/tasks/1794557442_6af6c6026a735_Cover.jpg', 75, '2026-11-13 08:10:42'),
(369, 340, './uploads/tasks/1794560155_6af6d09b1b229_HMA-Carousal-6_01.jpg', 76, '2026-11-13 08:55:55'),
(370, 340, './uploads/tasks/1794560155_6af6d09b1d73e_HMA-Carousal-6_02.jpg', 76, '2026-11-13 08:55:55'),
(371, 340, './uploads/tasks/1794560155_6af6d09b1f859_HMA-Carousal-6_03.jpg', 76, '2026-11-13 08:55:55'),
(372, 340, './uploads/tasks/1794560155_6af6d09b2195d_HMA-Carousal-6_04.jpg', 76, '2026-11-13 08:55:55'),
(373, 340, './uploads/tasks/1794560155_6af6d09b23a9a_HMA-Carousal-6_05.jpg', 76, '2026-11-13 08:55:55'),
(374, 341, './uploads/tasks/1794560284_6af6d11cd282b_Dr-Sufyan-Carousal-10_05.jpg', 76, '2026-11-13 08:58:04'),
(375, 341, './uploads/tasks/1794560284_6af6d11cd48ec_Dr-Sufyan-Carousal-10_04.jpg', 76, '2026-11-13 08:58:04'),
(376, 341, './uploads/tasks/1794560284_6af6d11cd68ac_Dr-Sufyan-Carousal-10_03.jpg', 76, '2026-11-13 08:58:04'),
(377, 341, './uploads/tasks/1794560284_6af6d11cd883c_Dr-Sufyan-Carousal-10_02.jpg', 76, '2026-11-13 08:58:04'),
(378, 341, './uploads/tasks/1794560284_6af6d11cda7dd_Dr-Sufyan-Carousal-10_01.jpg', 76, '2026-11-13 08:58:04'),
(379, 353, './uploads/tasks/1794560941_6af6d3ad76929_Dr-Nabila-Carousal-2_01.jpg', 76, '2026-11-13 09:09:01'),
(380, 353, './uploads/tasks/1794560941_6af6d3ad7896b_Dr-Nabila-Carousal-2_02.jpg', 76, '2026-11-13 09:09:01'),
(381, 349, './uploads/tasks/1794561619_6af6d653cdff0_Azure Post 3.jpg', 76, '2026-11-13 09:20:19'),
(382, 352, './uploads/tasks/1794563187_6af6dc730f98c_Ruqkya Welcom Post.jpg', 75, '2026-11-13 09:46:27'),
(383, 326, './uploads/tasks/1794563248_6af6dcb0aa752_Calestial-Carousal-3_01.jpg', 76, '2026-11-13 09:47:28'),
(384, 326, './uploads/tasks/1794563248_6af6dcb0ac788_Calestial-Carousal-3_02.jpg', 76, '2026-11-13 09:47:28'),
(385, 326, './uploads/tasks/1794563248_6af6dcb0ae4d3_Calestial-Carousal-3_03.jpg', 76, '2026-11-13 09:47:28'),
(386, 326, './uploads/tasks/1794563248_6af6dcb0b009e_Calestial-Carousal-3_04.jpg', 76, '2026-11-13 09:47:28'),
(387, 326, './uploads/tasks/1794563248_6af6dcb0b21b8_Calestial-Carousal-3_05.jpg', 76, '2026-11-13 09:47:28'),
(388, 354, './uploads/tasks/1794563823_6af6deeff1307_Crow Feet - Before After 1.jpg', 77, '2026-11-13 09:57:03'),
(389, 354, './uploads/tasks/1794563823_6af6deeff15c5_Crow feet - Before after 2.jpg', 77, '2026-11-13 09:57:03'),
(392, 354, './uploads/tasks/1794564828_6af6e2dcb5891_Azure Post 4.jpg', 76, '2026-11-13 10:13:48'),
(393, 351, './uploads/tasks/1794566019_6af6e78303bab_20 % off.jpg', 75, '2026-11-13 10:33:39'),
(394, 360, './uploads/tasks/1794663159_6af862f741f2a_Untitled.jpeg', 81, '2026-11-14 13:32:39'),
(395, 356, './uploads/tasks/1794809943_6afaa057aac74_Calestial-Carousal-4_01.jpg', 76, '2026-11-16 06:19:03'),
(396, 356, './uploads/tasks/1794809943_6afaa057ad623_Calestial-Carousal-4_02.jpg', 76, '2026-11-16 06:19:03'),
(397, 356, './uploads/tasks/1794809943_6afaa057af4a8_Calestial-Carousal-4_03.jpg', 76, '2026-11-16 06:19:03'),
(398, 356, './uploads/tasks/1794809943_6afaa057b124b_Calestial-Carousal-4_04.jpg', 76, '2026-11-16 06:19:03'),
(404, 369, './uploads/tasks/1794815759_6afab70f3f7ca_Zirconium crown.jpg', 75, '2026-11-16 07:55:59'),
(405, 371, './uploads/tasks/1794816746_6afabaeac2446_reel cover.jpg', 75, '2026-11-16 08:12:26'),
(406, 356, './uploads/tasks/1794816762_6afabafab3044_Calestial-Carousal-3_01.jpg', 76, '2026-11-16 08:12:42'),
(407, 356, './uploads/tasks/1794816762_6afabafab4ee3_Calestial-Carousal-3_02.jpg', 76, '2026-11-16 08:12:42'),
(408, 356, './uploads/tasks/1794816762_6afabafab6bf6_Calestial-Carousal-3_03.jpg', 76, '2026-11-16 08:12:42'),
(409, 356, './uploads/tasks/1794816762_6afabafab88d6_Calestial-Carousal-3_04.jpg', 76, '2026-11-16 08:12:42'),
(410, 356, './uploads/tasks/1794816762_6afabafaba632_Calestial-Carousal-3_05.jpg', 76, '2026-11-16 08:12:42'),
(411, 364, './uploads/tasks/1794817860_6afabf448de35_Sunrise Post 7.jpg', 76, '2026-11-16 08:31:00'),
(412, 367, './uploads/tasks/1794818826_6afac30ae2b0a_Dr-Nabila-Carousal-3_01.jpg', 76, '2026-11-16 08:47:06'),
(413, 367, './uploads/tasks/1794818826_6afac30ae4b75_Dr-Nabila-Carousal-3_02.jpg', 76, '2026-11-16 08:47:06'),
(414, 367, './uploads/tasks/1794818826_6afac30ae6728_Dr-Nabila-Carousal-3_03.jpg', 76, '2026-11-16 08:47:06'),
(415, 367, './uploads/tasks/1794818826_6afac30ae8210_Dr-Nabila-Carousal-3_04.jpg', 76, '2026-11-16 08:47:06'),
(416, 367, './uploads/tasks/1794818826_6afac30aeb9af_Dr-Nabila-Carousal-3_05.jpg', 76, '2026-11-16 08:47:06'),
(417, 364, './uploads/tasks/1794819214_6afac48e033dd_Sunrise Post 8.jpg', 76, '2026-11-16 08:53:34'),
(418, 364, './uploads/tasks/1794819214_6afac48e055bc_Sunrise Post 9.jpg', 76, '2026-11-16 08:53:34'),
(419, 368, './uploads/tasks/1794821037_6afacbad3eaa7_Sufyan-Carosual-5_01.jpg', 76, '2026-11-16 09:23:57'),
(420, 368, './uploads/tasks/1794821037_6afacbad40a56_Sufyan-Carosual-5_02.jpg', 76, '2026-11-16 09:23:57'),
(421, 368, './uploads/tasks/1794821037_6afacbad426a8_Sufyan-Carosual-5_03.jpg', 76, '2026-11-16 09:23:57'),
(422, 368, './uploads/tasks/1794821037_6afacbad4432c_Sufyan-Carosual-5_04.jpg', 76, '2026-11-16 09:23:57'),
(423, 368, './uploads/tasks/1794821037_6afacbad4637f_Sufyan-Carosual-5_05.jpg', 76, '2026-11-16 09:23:57'),
(424, 368, './uploads/tasks/1794821037_6afacbad48083_Sufyan-Carosual-5_06.jpg', 76, '2026-11-16 09:23:57'),
(425, 368, './uploads/tasks/1794821037_6afacbad4c1c1_Sufyan-Carosual-5_07.jpg', 76, '2026-11-16 09:23:57'),
(426, 368, './uploads/tasks/1794821037_6afacbad4e16a_Sufyan-Carosual-5_08.jpg', 76, '2026-11-16 09:23:57'),
(427, 368, './uploads/tasks/1794821037_6afacbad5076a_Sufyan-Carosual-5_09.jpg', 76, '2026-11-16 09:23:57'),
(428, 380, './uploads/tasks/1794822002_6afacf72b646d_upper arch.jpg', 75, '2026-11-16 09:40:02'),
(429, 376, './uploads/tasks/1794823055_6afad38f9eaa6_HMA-Carousal-7_01.jpg', 76, '2026-11-16 09:57:35'),
(430, 376, './uploads/tasks/1794823055_6afad38fa17d8_HMA-Carousal-7_02.jpg', 76, '2026-11-16 09:57:35'),
(431, 376, './uploads/tasks/1794823055_6afad38fa377e_HMA-Carousal-7_03.jpg', 76, '2026-11-16 09:57:35'),
(432, 376, './uploads/tasks/1794823055_6afad38fa5e2b_HMA-Carousal-7_04.jpg', 76, '2026-11-16 09:57:35'),
(433, 376, './uploads/tasks/1794823055_6afad38fa7f92_HMA-Carousal-7_05.jpg', 76, '2026-11-16 09:57:35'),
(434, 376, './uploads/tasks/1794823055_6afad38faa734_HMA-Carousal-7_06.jpg', 76, '2026-11-16 09:57:35'),
(435, 376, './uploads/tasks/1794823055_6afad38fac9cd_HMA-Carousal-7_07.jpg', 76, '2026-11-16 09:57:35'),
(436, 379, './uploads/tasks/1794823575_6afad597842fe_Veeners.jpg', 75, '2026-11-16 10:06:15'),
(437, 395, './uploads/tasks/1794833542_6afafc86b624c_Ideas for new ad - dental.jpeg', 77, '2026-11-16 12:52:22'),
(438, 395, './uploads/tasks/1794833542_6afafc86b65d7_Image Idea Designed From Chatgpt.png', 77, '2026-11-16 12:52:22'),
(439, 399, './uploads/tasks/1794894962_6afbec7207081_Idea for Image designed from Chatgpt 2.png', 77, '2026-11-17 05:56:02'),
(440, 399, './uploads/tasks/1794894962_6afbec720759b_Idea for Image Designed from Chatgpt..png', 77, '2026-11-17 05:56:02'),
(441, 399, './uploads/tasks/1794894962_6afbec7207bd3_Idea for New ads.jpeg', 77, '2026-11-17 05:56:02'),
(442, 391, './uploads/tasks/1794911213_6afc2bed01d48_Regal-Dental-Carousal-1_01.jpg', 76, '2026-11-17 10:26:53'),
(443, 391, './uploads/tasks/1794911213_6afc2bed03f20_Regal-Dental-Carousal-1_02.jpg', 76, '2026-11-17 10:26:53'),
(444, 391, './uploads/tasks/1794911213_6afc2bed05d9e_Regal-Dental-Carousal-1_03.jpg', 76, '2026-11-17 10:26:53'),
(445, 391, './uploads/tasks/1794911213_6afc2bed07c55_Regal-Dental-Carousal-1_04.jpg', 76, '2026-11-17 10:26:53'),
(446, 391, './uploads/tasks/1794911213_6afc2bed09a72_Regal-Dental-Carousal-1_05.jpg', 76, '2026-11-17 10:26:53'),
(447, 391, './uploads/tasks/1794911213_6afc2bed0b81f_Regal-Dental-Carousal-1_06.jpg', 76, '2026-11-17 10:26:53'),
(448, 391, './uploads/tasks/1794911213_6afc2bed0d6da_Regal-Dental-Carousal-1_07.jpg', 76, '2026-11-17 10:26:53'),
(449, 391, './uploads/tasks/1794911213_6afc2bed0f2f6_Regal-Dental-Carousal-1_08.jpg', 76, '2026-11-17 10:26:53'),
(450, 391, './uploads/tasks/1794911213_6afc2bed1120d_Regal-Dental-Carousal-1_09.jpg', 76, '2026-11-17 10:26:53'),
(451, 403, './uploads/tasks/1794978638_6afd334eed9cb_Braces Patient.jpg', 75, '2026-11-18 05:10:38'),
(452, 404, './uploads/tasks/1794978665_6afd3369346de_Implement.jpg', 75, '2026-11-18 05:11:05'),
(453, 398, './uploads/tasks/1794978765_6afd33cd5e5b4_crown prep before and after.jpg', 75, '2026-11-18 05:12:45'),
(454, 400, './uploads/tasks/1794982394_6afd41fa4186b_Sunrise Post 10.jpg', 76, '2026-11-18 06:13:14'),
(455, 400, './uploads/tasks/1794982394_6afd41fa43b2a_Sunrise Post 11.jpg', 76, '2026-11-18 06:13:14'),
(456, 411, './uploads/tasks/1794982447_6afd422f83baa_Content Image - Before after.png', 77, '2026-11-18 06:14:07'),
(457, 411, './uploads/tasks/1794982447_6afd422f83e41_Content Image 1.png', 77, '2026-11-18 06:14:07'),
(458, 411, './uploads/tasks/1794982447_6afd422f84074_Reference Image 1.jpg', 77, '2026-11-18 06:14:07'),
(459, 409, './uploads/tasks/1794982797_6afd438db532f_crown prep before and after.jpg', 75, '2026-11-18 06:19:57'),
(461, 414, './uploads/tasks/1794988627_6afd5a53d0fca_Sufyan-Carosual-6_01.jpg', 76, '2026-11-18 07:57:07'),
(462, 414, './uploads/tasks/1794988627_6afd5a53d3194_Sufyan-Carosual-6_02.jpg', 76, '2026-11-18 07:57:07'),
(463, 414, './uploads/tasks/1794988627_6afd5a53d5339_Sufyan-Carosual-6_03.jpg', 76, '2026-11-18 07:57:07'),
(464, 414, './uploads/tasks/1794988627_6afd5a53d749a_Sufyan-Carosual-6_04.jpg', 76, '2026-11-18 07:57:07'),
(465, 414, './uploads/tasks/1794988627_6afd5a53d94db_Sufyan-Carosual-6_05.jpg', 76, '2026-11-18 07:57:07'),
(466, 414, './uploads/tasks/1794988627_6afd5a53db508_Sufyan-Carosual-6_06.jpg', 76, '2026-11-18 07:57:07'),
(468, 416, './uploads/tasks/1794988858_6afd5b3acfcbf_5.jpg', 77, '2026-11-18 08:00:58'),
(469, 416, './uploads/tasks/1794988858_6afd5b3acfe97_Element Images.png', 77, '2026-11-18 08:00:58'),
(471, 378, './uploads/tasks/1794990286_6afd60ce9c391_HMA-Carousal-8_01.jpg', 76, '2026-11-18 08:24:46'),
(472, 378, './uploads/tasks/1794990286_6afd60ce9e539_HMA-Carousal-8_02.jpg', 76, '2026-11-18 08:24:46'),
(473, 378, './uploads/tasks/1794990286_6afd60cea06b3_HMA-Carousal-8_03.jpg', 76, '2026-11-18 08:24:46'),
(474, 378, './uploads/tasks/1794990286_6afd60cea2654_HMA-Carousal-8_04.jpg', 76, '2026-11-18 08:24:46'),
(475, 378, './uploads/tasks/1794990286_6afd60cea462c_HMA-Carousal-8_05.jpg', 76, '2026-11-18 08:24:46'),
(476, 410, './uploads/tasks/1794990703_6afd626f6affe_Full Mouth.jpg', 75, '2026-11-18 08:31:43'),
(477, 415, './uploads/tasks/1794991885_6afd670d29921_Calestial Reel Cover 13.jpg', 76, '2026-11-18 08:51:25'),
(478, 386, './uploads/tasks/1794992614_6afd69e6ea067_Calestial Reel Cover 14.jpg', 76, '2026-11-18 09:03:34'),
(479, 386, './uploads/tasks/1794992614_6afd69e6ec108_Calestial Reel Cover 15.jpg', 76, '2026-11-18 09:03:34'),
(480, 386, './uploads/tasks/1794993750_6afd6e56671dd_Calestial Reel Cover 16.jpg', 76, '2026-11-18 09:22:30'),
(482, 383, './uploads/tasks/1794994768_6afd725066b4b_Dr Nabila Reel Cover 6.jpg', 76, '2026-11-18 09:39:28'),
(483, 383, './uploads/tasks/1794995635_6afd75b3c924e_Dr Nabila Reel Cover 7.jpg', 76, '2026-11-18 09:53:55'),
(484, 383, './uploads/tasks/1794995635_6afd75b3cb730_Dr Nabila Reel Cover 8.jpg', 76, '2026-11-18 09:53:55'),
(485, 383, './uploads/tasks/1794995736_6afd76181b25a_Dr Nabila Reel Cover 3.jpg', 76, '2026-11-18 09:55:36'),
(486, 383, './uploads/tasks/1794995968_6afd7700c0502_Dr Nabila Reel Cover 9.jpg', 76, '2026-11-18 09:59:28'),
(488, 411, './uploads/tasks/1794997764_6afd7e04b6b5f_permanent laser hair.jpg', 75, '2026-11-18 10:29:24'),
(489, 413, './uploads/tasks/1794997845_6afd7e55759c1_Dr Sufyan Poster 1.jpg', 76, '2026-11-18 10:30:45'),
(490, 411, './uploads/tasks/1794998270_6afd7ffedda06_Tired of Shaving copy.jpg', 75, '2026-11-18 10:37:50'),
(491, 416, './uploads/tasks/1795067826_6afe8fb2c7405_permanent laser hair.jpg', 75, '2026-11-19 05:57:06'),
(492, 416, './uploads/tasks/1795070483_6afe9a1328688_Advanced Laser Hair Removal 2.jpg', 75, '2026-11-19 06:41:23'),
(493, 426, './uploads/tasks/1795078957_6afebb2d3421b_Botox Crow feet - Before after.jpg', 77, '2026-11-19 09:02:37'),
(494, 426, './uploads/tasks/1795078957_6afebb2d34370_Dark Circle - Before After .png', 77, '2026-11-19 09:02:37'),
(495, 426, './uploads/tasks/1795078957_6afebb2d3460b_IV Gluta Before after Image.jpg', 77, '2026-11-19 09:02:37'),
(496, 426, './uploads/tasks/1795078957_6afebb2d3477b_Jawline Thread before After.JPG', 77, '2026-11-19 09:02:37'),
(497, 426, './uploads/tasks/1795078957_6afebb2d3482d_Laser Hair Removal - Before After.jpg', 77, '2026-11-19 09:02:37'),
(498, 426, './uploads/tasks/1795078957_6afebb2d348db_Lip Fillers Before After.jpg', 77, '2026-11-19 09:02:37'),
(499, 426, './uploads/tasks/1795078957_6afebb2d3497c_Microneedling with PRP - before after.jpg', 77, '2026-11-19 09:02:37'),
(500, 426, './uploads/tasks/1795078957_6afebb2d34a24_PRP Beforr After.jpg', 77, '2026-11-19 09:02:37'),
(502, 426, './uploads/tasks/1795081618_6afec5920a33f_Azure-Carousal-1_02.jpg', 76, '2026-11-19 09:46:58'),
(503, 426, './uploads/tasks/1795081618_6afec5920bf89_Azure-Carousal-1_03.jpg', 76, '2026-11-19 09:46:58'),
(504, 426, './uploads/tasks/1795081618_6afec5920db3f_Azure-Carousal-1_04.jpg', 76, '2026-11-19 09:46:58'),
(505, 426, './uploads/tasks/1795081618_6afec5920f898_Azure-Carousal-1_05.jpg', 76, '2026-11-19 09:46:58'),
(506, 426, './uploads/tasks/1795081618_6afec592115c2_Azure-Carousal-1_06.jpg', 76, '2026-11-19 09:46:58'),
(507, 426, './uploads/tasks/1795081618_6afec5921317a_Azure-Carousal-1_07.jpg', 76, '2026-11-19 09:46:58'),
(508, 426, './uploads/tasks/1795081618_6afec59214d5b_Azure-Carousal-1_08.jpg', 76, '2026-11-19 09:46:58'),
(509, 426, './uploads/tasks/1795081618_6afec5921699e_Azure-Carousal-1_09.jpg', 76, '2026-11-19 09:46:58'),
(510, 426, './uploads/tasks/1795081618_6afec59218592_Azure-Carousal-1_10.jpg', 76, '2026-11-19 09:46:58'),
(511, 372, './uploads/tasks/1795083609_6afecd5907628_Dr-Nabila-Carousal-4_01.jpg', 76, '2026-11-19 10:20:09'),
(512, 372, './uploads/tasks/1795083609_6afecd590950d_Dr-Nabila-Carousal-4_02.jpg', 76, '2026-11-19 10:20:09'),
(513, 372, './uploads/tasks/1795083609_6afecd590cd04_Dr-Nabila-Carousal-4_03.jpg', 76, '2026-11-19 10:20:09'),
(514, 372, './uploads/tasks/1795083609_6afecd590edf6_Dr-Nabila-Carousal-4_04.jpg', 76, '2026-11-19 10:20:09'),
(515, 372, './uploads/tasks/1795083609_6afecd5911365_Dr-Nabila-Carousal-4_05.jpg', 76, '2026-11-19 10:20:09'),
(516, 372, './uploads/tasks/1795083609_6afecd5913819_Dr-Nabila-Carousal-4_06.jpg', 76, '2026-11-19 10:20:09'),
(517, 426, './uploads/tasks/1795083977_6afecec9bbb67_Azure-Carousal-1_01.jpg', 76, '2026-11-19 10:26:17'),
(518, 440, './uploads/tasks/1795160980_6afffb944a61b_Qasraj-Carousal-1_01.jpg', 76, '2026-11-20 07:49:40'),
(519, 440, './uploads/tasks/1795160980_6afffb9451f0b_Qasraj-Carousal-1_02.jpg', 76, '2026-11-20 07:49:40'),
(520, 440, './uploads/tasks/1795160980_6afffb945ccb4_Qasraj-Carousal-1_03.jpg', 76, '2026-11-20 07:49:40'),
(521, 440, './uploads/tasks/1795160980_6afffb945f1eb_Qasraj-Carousal-1_04.jpg', 76, '2026-11-20 07:49:40'),
(522, 440, './uploads/tasks/1795160980_6afffb94610dd_Qasraj-Carousal-1_05.jpg', 76, '2026-11-20 07:49:40'),
(523, 440, './uploads/tasks/1795160980_6afffb9462f01_Qasraj-Carousal-1_06.jpg', 76, '2026-11-20 07:49:40'),
(524, 431, './uploads/tasks/1795164765_6b000a5d84c57_Sufyan-Carosual-7_01.jpg', 76, '2026-11-20 08:52:45'),
(525, 431, './uploads/tasks/1795164765_6b000a5d86d99_Sufyan-Carosual-7_02.jpg', 76, '2026-11-20 08:52:45'),
(526, 431, './uploads/tasks/1795164765_6b000a5d88b32_Sufyan-Carosual-7_03.jpg', 76, '2026-11-20 08:52:45'),
(527, 431, './uploads/tasks/1795164765_6b000a5d8a96f_Sufyan-Carosual-7_04.jpg', 76, '2026-11-20 08:52:45'),
(528, 431, './uploads/tasks/1795164765_6b000a5d8c5b0_Sufyan-Carosual-7_05.jpg', 76, '2026-11-20 08:52:45'),
(529, 431, './uploads/tasks/1795164765_6b000a5d8e2c8_Sufyan-Carosual-7_06.jpg', 76, '2026-11-20 08:52:45'),
(530, 435, './uploads/tasks/1795165782_6b000e56e5e13_HMA Post 2.jpg', 76, '2026-11-20 09:09:42'),
(531, 436, './uploads/tasks/1795166588_6b00117c8031b_HMA Post 3.jpg', 76, '2026-11-20 09:23:08'),
(532, 437, './uploads/tasks/1795169407_6b001c7f0de36_Dr Nabila Post 3.jpg', 76, '2026-11-20 10:10:07'),
(533, 425, './uploads/tasks/1795176032_6b0036604e8ab_Post 1.jpg', 75, '2026-11-20 12:00:32'),
(534, 425, './uploads/tasks/1795176032_6b00366050df4_Post 2.jpg', 75, '2026-11-20 12:00:32'),
(535, 425, './uploads/tasks/1795176032_6b00366052c1b_Post 3.jpg', 75, '2026-11-20 12:00:32'),
(536, 425, './uploads/tasks/1795176032_6b00366054e1d_Post 4.jpg', 75, '2026-11-20 12:00:32'),
(537, 425, './uploads/tasks/1795176032_6b00366056d4f_Post 5.jpg', 75, '2026-11-20 12:00:32'),
(538, 425, './uploads/tasks/1795176032_6b00366058cbd_Post 6.jpg', 75, '2026-11-20 12:00:32'),
(539, 425, './uploads/tasks/1795176032_6b0036605a9d9_Post 7.jpg', 75, '2026-11-20 12:00:32'),
(540, 425, './uploads/tasks/1795176032_6b0036605c74f_Post 8.jpg', 75, '2026-11-20 12:00:32'),
(541, 425, './uploads/tasks/1795176032_6b0036605e681_Post 9.jpg', 75, '2026-11-20 12:00:32'),
(542, 425, './uploads/tasks/1795176032_6b003660605bc_Post 10.jpg', 75, '2026-11-20 12:00:32'),
(543, 350, './uploads/tasks/1795414997_6b03dbd581967_Sunrise Post 12.jpg', 76, '2026-11-23 06:23:17'),
(544, 350, './uploads/tasks/1795414997_6b03dbd583f32_Sunrise Post 13.jpg', 76, '2026-11-23 06:23:17'),
(545, 350, './uploads/tasks/1795414997_6b03dbd586000_Sunrise Post 14.jpg', 76, '2026-11-23 06:23:17'),
(546, 373, './uploads/tasks/1795417729_6b03e68189cef_Dr-Nabila-Carousal-5_01.jpg', 76, '2026-11-23 07:08:49'),
(547, 373, './uploads/tasks/1795417729_6b03e6818d5ac_Dr-Nabila-Carousal-5_02.jpg', 76, '2026-11-23 07:08:49'),
(548, 373, './uploads/tasks/1795417729_6b03e6818f698_Dr-Nabila-Carousal-5_03.jpg', 76, '2026-11-23 07:08:49'),
(549, 373, './uploads/tasks/1795417729_6b03e681919de_Dr-Nabila-Carousal-5_04.jpg', 76, '2026-11-23 07:08:49'),
(550, 373, './uploads/tasks/1795417729_6b03e681938f8_Dr-Nabila-Carousal-5_05.jpg', 76, '2026-11-23 07:08:49'),
(551, 373, './uploads/tasks/1795417729_6b03e68195803_Dr-Nabila-Carousal-5_06.jpg', 76, '2026-11-23 07:08:49'),
(552, 373, './uploads/tasks/1795417729_6b03e68197757_Dr-Nabila-Carousal-5_07.jpg', 76, '2026-11-23 07:08:49'),
(553, 373, './uploads/tasks/1795417729_6b03e681997c6_Dr-Nabila-Carousal-5_08.jpg', 76, '2026-11-23 07:08:49'),
(554, 443, './uploads/tasks/1795418853_6b03eae5c9e68_HMA Reel Cover 11.jpg', 76, '2026-11-23 07:27:33'),
(555, 443, './uploads/tasks/1795418853_6b03eae5cbad7_HMA Reel Cover 12.jpg', 76, '2026-11-23 07:27:33'),
(556, 445, './uploads/tasks/1795419411_6b03ed13f24d6_Dr Nabila Post 3.jpg', 76, '2026-11-23 07:36:51'),
(557, 446, './uploads/tasks/1795419549_6b03ed9d9af79_Before After Sessions - Skin Glow.png', 77, '2026-11-23 07:39:09'),
(558, 446, './uploads/tasks/1795419549_6b03ed9d9b195_Urdu ad Idea.jpeg', 77, '2026-11-23 07:39:09'),
(561, 446, './uploads/tasks/1795422681_6b03f9d9302ee_Azure Post 5.jpg', 76, '2026-11-23 08:31:21'),
(562, 434, './uploads/tasks/1795428291_6b040fc3261ee_HMA-Carousal-9_01.jpg', 76, '2026-11-23 10:04:51'),
(563, 434, './uploads/tasks/1795428291_6b040fc32871d_HMA-Carousal-9_02.jpg', 76, '2026-11-23 10:04:51'),
(564, 434, './uploads/tasks/1795428291_6b040fc32aafb_HMA-Carousal-9_03.jpg', 76, '2026-11-23 10:04:51'),
(565, 434, './uploads/tasks/1795428291_6b040fc32d6c2_HMA-Carousal-9_04.jpg', 76, '2026-11-23 10:04:51'),
(566, 434, './uploads/tasks/1795428291_6b040fc32fe8f_HMA-Carousal-9_05.jpg', 76, '2026-11-23 10:04:51'),
(567, 461, './uploads/tasks/1795501711_6b052e8feedf7_Pre Launch Post reference.jpg', 77, '2026-11-24 06:28:31'),
(568, 457, './uploads/tasks/1795501718_6b052e96548cf_Facebook Cover Photo.jpg', 76, '2026-11-24 06:28:38'),
(572, 466, './uploads/tasks/1795587730_6b067e92c9a53_HMA Post 4.jpg', 76, '2026-11-25 06:22:11'),
(573, 471, './uploads/tasks/1795592600_6b06919876e9c_Reference Image.jpg', 85, '2026-11-25 07:43:20'),
(574, 467, './uploads/tasks/1795593033_6b06934904965_Sunrise Post 15.jpg', 76, '2026-11-25 07:50:33'),
(575, 467, './uploads/tasks/1795593033_6b06934906e80_Sunrise Post 16.jpg', 76, '2026-11-25 07:50:33'),
(576, 467, './uploads/tasks/1795593033_6b06934908d4f_Sunrise Post 17.jpg', 76, '2026-11-25 07:50:33'),
(577, 454, './uploads/tasks/1795593519_6b06952fb1c20_Today design 2.jpg', 75, '2026-11-25 07:58:39'),
(578, 469, './uploads/tasks/1795595764_6b069df450569_Dr Sufyan Poster 2.jpg', 76, '2026-11-25 08:36:04'),
(579, 469, './uploads/tasks/1795595764_6b069df455763_Dr Sufyan Poster 3.jpg', 76, '2026-11-25 08:36:04'),
(580, 469, './uploads/tasks/1795595764_6b069df45f627_Dr Sufyan Poster 4.jpg', 76, '2026-11-25 08:36:04'),
(581, 374, './uploads/tasks/1795599128_6b06ab18e9172_Dr-Nabila-Carousal-6_01.jpg', 76, '2026-11-25 09:32:08'),
(582, 374, './uploads/tasks/1795599128_6b06ab18eb44f_Dr-Nabila-Carousal-6_02.jpg', 76, '2026-11-25 09:32:08'),
(583, 374, './uploads/tasks/1795599128_6b06ab18ed40f_Dr-Nabila-Carousal-6_03.jpg', 76, '2026-11-25 09:32:08'),
(584, 374, './uploads/tasks/1795599128_6b06ab18eefcc_Dr-Nabila-Carousal-6_04.jpg', 76, '2026-11-25 09:32:08'),
(585, 374, './uploads/tasks/1795599128_6b06ab18f0c3b_Dr-Nabila-Carousal-6_05.jpg', 76, '2026-11-25 09:32:08'),
(586, 374, './uploads/tasks/1795599128_6b06ab18f29db_Dr-Nabila-Carousal-6_06.jpg', 76, '2026-11-25 09:32:08'),
(587, 482, './uploads/tasks/1795599572_6b06acd469619_Reel Cover 2.jpg', 76, '2026-11-25 09:39:32'),
(588, 450, './uploads/tasks/1795599815_6b06adc74f3b4_prp.jpg', 75, '2026-11-25 09:43:35'),
(589, 450, './uploads/tasks/1795599878_6b06ae06f1fea_Drips.jpg', 75, '2026-11-25 09:44:38'),
(590, 484, './uploads/tasks/1795601007_6b06b26f6fbce_Dr Sufyan Poster 5.jpg', 76, '2026-11-25 10:03:27'),
(591, 484, './uploads/tasks/1795601007_6b06b26f71fdd_Dr Sufyan Poster 6.jpg', 76, '2026-11-25 10:03:27'),
(592, 424, './uploads/tasks/1795602680_6b06b8f8e220e_Calestial-Carousal-5_01.jpg', 76, '2026-11-25 10:31:20'),
(593, 424, './uploads/tasks/1795602680_6b06b8f8e4420_Calestial-Carousal-5_02.jpg', 76, '2026-11-25 10:31:20'),
(594, 424, './uploads/tasks/1795602680_6b06b8f8e64e3_Calestial-Carousal-5_03.jpg', 76, '2026-11-25 10:31:20'),
(595, 424, './uploads/tasks/1795602680_6b06b8f8e8d06_Calestial-Carousal-5_04.jpg', 76, '2026-11-25 10:31:20'),
(596, 424, './uploads/tasks/1795602680_6b06b8f8eb34c_Calestial-Carousal-5_05.jpg', 76, '2026-11-25 10:31:20'),
(597, 424, './uploads/tasks/1795602680_6b06b8f8edf4f_Calestial-Carousal-5_06.jpg', 76, '2026-11-25 10:31:20'),
(598, 448, './uploads/tasks/1795603702_6b06bcf6831a8_aesthetic clinic.jpg', 75, '2026-11-25 10:48:22'),
(599, 491, './uploads/tasks/1795692968_6b0819a89e1f5_Dental Crown.jpg', 75, '2026-11-26 11:36:08'),
(600, 491, './uploads/tasks/1795692968_6b0819a8a01df_Dental scaling.jpg', 75, '2026-11-26 11:36:08'),
(601, 491, './uploads/tasks/1795692968_6b0819a8a1eb4_dentist immediately after crown cementation.jpg', 75, '2026-11-26 11:36:08'),
(602, 491, './uploads/tasks/1795692968_6b0819a8a3d09_Small Cavity fix it before it gats big.jpg', 75, '2026-11-26 11:36:08'),
(603, 377, './uploads/tasks/1796014722_6b0d0282a1415_HMA-Carousal-9_01.jpg', 76, '2026-11-30 04:58:42'),
(604, 377, './uploads/tasks/1796014722_6b0d0282a3a5f_HMA-Carousal-9_02.jpg', 76, '2026-11-30 04:58:42'),
(605, 377, './uploads/tasks/1796014722_6b0d0282a5b7f_HMA-Carousal-9_03.jpg', 76, '2026-11-30 04:58:42'),
(606, 377, './uploads/tasks/1796014722_6b0d0282a7c1d_HMA-Carousal-9_04.jpg', 76, '2026-11-30 04:58:42'),
(607, 377, './uploads/tasks/1796014722_6b0d0282a9c8b_HMA-Carousal-9_05.jpg', 76, '2026-11-30 04:58:42'),
(608, 375, './uploads/tasks/1796016041_6b0d07a9dcb8b_Dr-Nabila-Carousal-7_01.jpg', 76, '2026-11-30 05:20:41'),
(609, 375, './uploads/tasks/1796016041_6b0d07a9e0a34_Dr-Nabila-Carousal-7_02.jpg', 76, '2026-11-30 05:20:41'),
(610, 375, './uploads/tasks/1796016041_6b0d07a9e2c8f_Dr-Nabila-Carousal-7_03.jpg', 76, '2026-11-30 05:20:41'),
(611, 375, './uploads/tasks/1796016041_6b0d07a9e4e1b_Dr-Nabila-Carousal-7_04.jpg', 76, '2026-11-30 05:20:41'),
(612, 495, './uploads/tasks/1796018625_6b0d11c107703_Full Mouth.jpg', 75, '2026-11-30 06:03:45'),
(613, 485, './uploads/tasks/1796019624_6b0d15a8f294c_Calestial Reel Cover 17.jpg', 76, '2026-11-30 06:20:24'),
(614, 487, './uploads/tasks/1796021690_6b0d1dbaabb48_Sunrise Post 18.jpg', 76, '2026-11-30 06:54:50'),
(615, 487, './uploads/tasks/1796021690_6b0d1dbaae074_Sunrise Post 19.jpg', 76, '2026-11-30 06:54:50'),
(616, 487, './uploads/tasks/1796021690_6b0d1dbab00d9_Sunrise Post 20.jpg', 76, '2026-11-30 06:54:50'),
(617, 496, './uploads/tasks/1796030946_6b0d41e206886_Premium-Psychiatric-Clinic-Post-1_01.jpg', 76, '2026-11-30 09:29:06'),
(618, 496, './uploads/tasks/1796030946_6b0d41e20a792_Premium-Psychiatric-Clinic-Post-1_02.jpg', 76, '2026-11-30 09:29:06'),
(619, 496, './uploads/tasks/1796030946_6b0d41e20c3f8_Premium-Psychiatric-Clinic-Post-1_03.jpg', 76, '2026-11-30 09:29:06'),
(620, 496, './uploads/tasks/1796030946_6b0d41e20e172_Premium-Psychiatric-Clinic-Post-1_04.jpg', 76, '2026-11-30 09:29:06'),
(621, 496, './uploads/tasks/1796030946_6b0d41e20ffa5_Premium-Psychiatric-Clinic-Post-1_05.jpg', 76, '2026-11-30 09:29:06'),
(622, 496, './uploads/tasks/1796030946_6b0d41e2122c4_Premium-Psychiatric-Clinic-Post-1_06.jpg', 76, '2026-11-30 09:29:06'),
(626, 500, './uploads/tasks/1796032842_6b0d494a5f5fc_Saira Saloon Post 1.jpg', 76, '2026-11-30 10:00:42'),
(627, 500, './uploads/tasks/1796032842_6b0d494a6145d_Saira Saloon Post 2.jpg', 76, '2026-11-30 10:00:42'),
(628, 500, './uploads/tasks/1796032842_6b0d494a6343d_Saira Saloon Post 3.jpg', 76, '2026-11-30 10:00:42'),
(629, 502, './uploads/tasks/1796033389_6b0d4b6d76f42_LAMHA Logo.png', 70, '2026-11-30 10:09:49'),
(630, 501, './uploads/tasks/1796042255_6b0d6e0f4aeb5_aura by qusraj.jpg', 75, '2026-11-30 12:37:35'),
(631, 499, './uploads/tasks/1796044711_6b0d77a7a2114_2 design.jpg', 75, '2026-11-30 13:18:31'),
(632, 499, './uploads/tasks/1796044711_6b0d77a7a4920_Chai design.jpg', 75, '2026-11-30 13:18:31'),
(633, 502, './uploads/tasks/1796103721_6b0e5e29b5167_Lamha-Poster-1_01.jpg', 76, '2026-12-01 05:42:01'),
(634, 502, './uploads/tasks/1796103721_6b0e5e29b7421_Lamha-Poster-1_02.jpg', 76, '2026-12-01 05:42:01'),
(635, 502, './uploads/tasks/1796103721_6b0e5e29b93ba_Lamha-Poster-1_03.jpg', 76, '2026-12-01 05:42:01'),
(639, 502, './uploads/tasks/1796107735_6b0e6dd799f45_Lamha Poster 2.jpg', 76, '2026-12-01 06:48:55'),
(640, 502, './uploads/tasks/1796107735_6b0e6dd79c1d8_Lamha Poster 3.jpg', 76, '2026-12-01 06:48:55'),
(641, 502, './uploads/tasks/1796107735_6b0e6dd79e05b_Lamha Poster 4.jpg', 76, '2026-12-01 06:48:55'),
(642, 503, './uploads/tasks/1796113166_6b0e830e69f5a_Jugno Poster 1.jpg', 76, '2026-12-01 08:19:26'),
(643, 503, './uploads/tasks/1796113166_6b0e830e6be96_Jugno Poster 2.jpg', 76, '2026-12-01 08:19:26'),
(644, 504, './uploads/tasks/1796116931_6b0e91c36ecfb_Saira Saloon Post 4.jpg', 76, '2026-12-01 09:22:11'),
(645, 504, './uploads/tasks/1796116931_6b0e91c372c7e_Saira Saloon Post 5.jpg', 76, '2026-12-01 09:22:11'),
(646, 504, './uploads/tasks/1796116931_6b0e91c374a8f_Saira Saloon Post 6.jpg', 76, '2026-12-01 09:22:11');

-- --------------------------------------------------------

--
-- Table structure for table `task_priorities`
--

CREATE TABLE `task_priorities` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `priority_level` enum('Critical','High','Medium','Low') NOT NULL,
  `assigned_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `task_revisions`
--

CREATE TABLE `task_revisions` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `requested_by` int(11) NOT NULL,
  `description` text NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Open',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `resolved_at` timestamp NULL DEFAULT NULL,
  `resolved_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `task_revisions`
--

INSERT INTO `task_revisions` (`id`, `task_id`, `requested_by`, `description`, `status`, `created_at`, `resolved_at`, `resolved_by`) VALUES
(2, 215, 69, 'changes in designs', 'Open', '2026-11-03 12:13:53', NULL, NULL),
(3, 215, 69, 'remove word doctor and check spell of derma from google and share again', 'Open', '2026-11-04 05:32:59', NULL, NULL),
(4, 315, 70, 'remove waxing and add laser as there will no services of waxing', 'Open', '2026-11-11 07:30:42', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `task_shared_links`
--

CREATE TABLE `task_shared_links` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `url` varchar(2048) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `task_shared_links`
--

INSERT INTO `task_shared_links` (`id`, `task_id`, `user_id`, `title`, `url`, `created_at`) VALUES
(3, 204, 71, 'Drive', 'https://drive.google.com/drive/folders/1YP0a4An63vJHYNF7oybmFkPegIbB4zDU', '2026-11-02 10:40:07'),
(8, 209, 70, 'Docs Link', 'https://docs.google.com/document/d/14E1Di8_UL08QLOSiszkYjJgAYKbIceMtbVSPneeltZo/edit?tab=t.l3xza1jrjhxe', '2026-11-03 05:05:21'),
(10, 212, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1vvyRdrRZPM3bOTzZjwfazR_zswW6PwmJ', '2026-11-03 06:58:13'),
(11, 213, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1Z5nQL7nKLn_0Br2j_Qfky1H1R6-X6ItO', '2026-11-03 06:59:42'),
(12, 205, 74, 'Medial Facial And Salon Facial Difference', 'https://drive.google.com/drive/folders/14lDXF8c_VQeGIh4sbOFNm169-flENaOV', '2026-11-03 07:17:56'),
(13, 214, 74, 'Carbon Laser Facial', 'https://drive.google.com/drive/folders/14lDXF8c_VQeGIh4sbOFNm169-flENaOV', '2026-11-03 08:34:09'),
(15, 213, 74, 'Dr Laraib Botox', 'https://drive.google.com/drive/folders/1lrOHTcbScFXE8lyiM1Hrn_vpmorpUlly', '2026-11-03 11:33:08'),
(16, 225, 70, 'Drive Link', 'https://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-04 04:59:36'),
(17, 226, 70, 'Drive Link', 'https://drive.google.com/drive/folders/18wstDRII55uGt2Dd8DRcAMYlBQaOKmXQ?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-04 05:01:12'),
(18, 217, 74, 'Exosomes', 'https://drive.google.com/drive/folders/1j-5yQzJf-SwpHMEdZq7J38KdVklzXuam', '2026-11-04 05:43:04'),
(19, 204, 74, 'Dr Laraib Educational', 'https://drive.google.com/drive/folders/1E5j9fnfqZPqOtUJpYuJrKyz0WKTvRhfN', '2026-11-04 06:47:36'),
(20, 209, 74, 'Zirconium Crown', 'https://drive.google.com/drive/folders/1qfBOng15eaJMelIK7cuJ1gFIZveRp7Oy', '2026-11-04 09:48:00'),
(21, 212, 74, 'Dr Umar facelit Educational Video', 'https://drive.google.com/drive/folders/1Wb_p549qqxwbryspomYmSdtMDl7FOTj9', '2026-11-04 12:28:56'),
(22, 242, 74, 'Reel', 'https://drive.google.com/drive/folders/1VII70XBXQKqrcd4DNX5T9s5MH-_ygBhV', '2026-11-04 12:57:40'),
(23, 219, 77, 'Google Sheet', 'https://docs.google.com/spreadsheets/d/1E0-EVWgbWOsto8PtRQkAYQ6yVdiKKLKnXSdzRUs8WBM/edit?pli=1&gid=0#gid=0', '2026-11-04 13:07:01'),
(24, 243, 74, 'I8 clinic reel', 'https://drive.google.com/drive/folders/1j-5yQzJf-SwpHMEdZq7J38KdVklzXuam', '2026-11-04 13:12:39'),
(25, 247, 70, 'Docs Link', 'https://docs.google.com/document/d/19iC-d4SOfu685VcLuu2nGKBJcaRct4sMGuo_YqEIWVg/edit?tab=t.0', '2026-11-05 09:44:36'),
(27, 226, 74, 'Dental Implant', 'https://drive.google.com/drive/folders/1feb7E-RtRUDNlESyK9pQsLr_KX5rdJbz', '2026-11-05 12:52:35'),
(28, 247, 74, 'coming soon reel', 'https://drive.google.com/drive/folders/1HOn3gfDNK-FsSBNAAFjmMqt8kYOGk6vI', '2026-11-05 13:10:53'),
(29, 250, 70, 'Drive Link', 'https://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-05 13:32:02'),
(31, 254, 69, 'Exsome Video LInk', 'https://drive.google.com/drive/folders/1j-5yQzJf-SwpHMEdZq7J38KdVklzXuam', '2026-11-06 07:46:10'),
(32, 252, 74, '3 Reels', 'https://drive.google.com/drive/folders/1F2RtkvOna07-PdJg7Rv0a-wywx18ukfy', '2026-11-06 10:53:22'),
(33, 260, 70, 'Drive Link', 'https://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-06 11:22:59'),
(34, 261, 70, 'Drive Link', 'https://drive.google.com/drive/folders/184T9FlsR6GolUPXLJScNhaLpjhdhAjd8?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-06 11:25:09'),
(35, 264, 74, 'Dr Nabila Reel', 'https://drive.google.com/drive/folders/1nh5CzO8EpHIi9N-iX15rd6v5gk1fX79a', '2026-11-06 12:46:15'),
(36, 263, 74, 'HMA reel', 'https://drive.google.com/drive/folders/1ikaGEisrbCe7SVjEVKs8iotV8WgM5hV2', '2026-11-06 13:10:58'),
(39, 270, 70, 'Docs Link', 'https://docs.google.com/document/d/1OVNSJvqOTJohYrotnSYeJHC7qv-Zqe_YS-jZll8uMik/edit?tab=t.bcp4kymauq5q', '2026-11-09 05:41:46'),
(40, 258, 74, 'CO2 Laser Treatment', 'https://drive.google.com/drive/folders/1X41qCy9knyyK_0U0P3-9XAYQxi51DGDR', '2026-11-09 07:24:37'),
(42, 277, 70, 'Drive Link', 'https://drive.google.com/file/d/1iIq59gdDmJ2yTEOzn8rpCScVdvo3Bo_5/view?usp=drive_link', '2026-11-09 07:58:52'),
(44, 281, 69, 'data new', 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77?usp=sharing', '2026-11-09 08:42:28'),
(45, 260, 74, 'Instant Glow', 'https://drive.google.com/drive/folders/1JEPvAYwVSR8Lur5PSiX2iO8sxxgxPqAG', '2026-11-09 10:22:02'),
(46, 277, 74, 'Dr Issa Video', 'https://drive.google.com/drive/folders/14eq0tfVfnrwRn5NtJ6Uvd5f7elVQs5fQ', '2026-11-09 10:59:38'),
(47, 249, 77, 'Dental Designs', 'https://drive.google.com/drive/folders/1MUJLFUuuEIsskoZCs3OkO6bkX5Qkf2Tr', '2026-11-09 12:18:55'),
(48, 311, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz', '2026-11-10 09:21:42'),
(49, 276, 74, 'Dr Ruqya Intro', 'https://drive.google.com/drive/folders/14XLDGIIxcUErBJBjTBD0POUxR9QzT0-B', '2026-11-10 09:26:25'),
(50, 314, 77, 'Reference Videos', 'https://drive.google.com/drive/folders/1ulxGQEj85SF96GsXZS-HZZtWybP0o4IT?dmr=1&ec=wgc-drive-%5Bmodule%5D-goto', '2026-11-10 09:33:49'),
(51, 300, 74, 'CO2 I8', 'https://drive.google.com/drive/folders/1O2x3gGg2ojHRirqIU7VEt1hf8LPbNVU5', '2026-11-10 10:44:15'),
(52, 313, 74, 'Microneedling', 'https://drive.google.com/drive/folders/1wzR9nmPfsCzTdMFN4G7u4KPn5V852mKQ', '2026-11-11 05:54:02'),
(53, 314, 74, 'IV Drip', 'https://drive.google.com/drive/folders/1QmJ9B18kiUQj-zlM1dqoA79UmotIYfmX', '2026-11-11 08:09:37'),
(54, 307, 74, '1 Ai Reel 1 tranding', 'https://drive.google.com/drive/folders/1f_TlUitf7sji6kdhyoaMAMCks8d5HTMI', '2026-11-11 11:17:39'),
(55, 320, 74, 'Dental pain rarely comes out of nowhere.', 'https://drive.google.com/drive/folders/1jBt-XDGFlQh5OIMSMZzCdzilMGV6MKvg', '2026-11-11 11:46:38'),
(56, 328, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1ODOldj9iGemZZe-gl08H0EOi0ka7OgJz', '2026-11-12 09:33:57'),
(57, 328, 74, 'hamara ghr banne mai itna time q lag rha nhai', 'https://drive.google.com/drive/folders/15lMzG1t9RfM74ifpjSaVuTmxZ7b9ObV8', '2026-11-12 10:37:53'),
(58, 329, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1J1YP3rLHX6fkUO5vR9V2mzFxverGoJ77', '2026-11-12 11:44:12'),
(61, 334, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1CbmLH1ZVDiabDzeFTmhY3YDxq1dNYeEY', '2026-11-12 12:12:24'),
(62, 335, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1cup3gngQZ5K2icC2XH7egDuJo60CcKi9', '2026-11-12 12:14:16'),
(63, 337, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1xTDnVZsNpU_jdgJAmuGo9SSWSUQVkZ-k', '2026-11-12 12:37:43'),
(64, 330, 74, '2 videos', 'https://drive.google.com/drive/folders/10FKMeNMN1R3DfRj9ikY95NuWCRyjdmYP', '2026-11-13 07:13:23'),
(65, 346, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1Fp-e5C6qzKZIfmGyd-4y4K_1EU3ZJk2N', '2026-11-13 07:36:20'),
(67, 349, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1WAMmV3yGnLzyIasy1VqRphGNH5kfFbKH', '2026-11-13 08:11:22'),
(68, 350, 70, 'Docs Link', 'https://docs.google.com/document/d/1OVNSJvqOTJohYrotnSYeJHC7qv-Zqe_YS-jZll8uMik/edit?tab=t.bcp4kymauq5q', '2026-11-13 08:16:56'),
(69, 329, 74, 'Work progress', 'https://drive.google.com/drive/folders/1hIPF4WLEVonb47Jm-cR8M4092puSY2is', '2026-11-13 08:31:19'),
(70, 335, 74, 'hydraficial', 'https://drive.google.com/drive/folders/1z89gClmzAl5svqFcXlfcGpEXgZhZ2PJ7', '2026-11-13 10:33:48'),
(71, 355, 74, 'Dr Birjees', 'https://drive.google.com/drive/folders/1Tx_VCqF3WCFAkUKNdjdK8vk_DVDnTthl', '2026-11-13 11:23:30'),
(74, 265, 74, 'carbon laser', 'https://drive.google.com/drive/folders/1fRgH9rcFbfRV1W5babEuO606V4Wqgwdr', '2026-11-16 06:12:51'),
(75, 369, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1jF3KK5Thn9Iau6Tc9RsI2eD-W1FGiJb_?usp=sharing', '2026-11-16 06:56:24'),
(76, 370, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1shFGZ4QpXKJvk57vR4E1iyD5FquD57Mm?usp=drive_link', '2026-11-16 07:00:08'),
(77, 371, 71, 'https://drive.google.com/file/d/1I0pkVlefUwhUAwRkmBja18Bi0KJN6UPr/view?usp=sharing', 'https://drive.google.com/file/d/1I0pkVlefUwhUAwRkmBja18Bi0KJN6UPr/view?usp=sharing', '2026-11-16 07:29:29'),
(78, 334, 74, 'Shareen blogger testemonial', 'https://drive.google.com/drive/folders/1jadxXsvKpccb4tnfWHvKfeYUQr77D8yf', '2026-11-16 07:57:59'),
(79, 376, 70, 'Drive Link', 'https://www.instagram.com/p/DR_XSLkjD3N/?srtk=OHFld3doYzFyNGRy', '2026-11-16 07:58:56'),
(80, 377, 70, 'Drive Link', 'https://www.instagram.com/p/DdkPVBXiOhy/?dlrf=c21jNHJobG43Mmk=', '2026-11-16 08:00:12'),
(81, 378, 70, 'Drive Link', 'https://www.instagram.com/p/Dc29f25EXKS/?xtok=MXRhMGM3YTlsaTluZw%3D%3D', '2026-11-16 08:01:25'),
(82, 379, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/11lzIcgiI4UPli87V1k3o3s-oeQ7IZh-E', '2026-11-16 08:37:50'),
(83, 380, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1zxd-CzjoCErWsfVgZVe9Em_Nb32HXurl?usp=drive_link', '2026-11-16 08:39:21'),
(84, 381, 74, 'Shareen blogger testemonial', 'https://drive.google.com/drive/folders/1jadxXsvKpccb4tnfWHvKfeYUQr77D8yf', '2026-11-16 08:46:43'),
(85, 390, 77, 'Carousel Pictures', 'https://drive.google.com/drive/folders/1Oxi_Pa_Z4OWXdH3DpobH-1UAT1pW5NYN?usp=drive_link', '2026-11-16 12:31:02'),
(86, 391, 77, 'Carousel Pictures', 'https://drive.google.com/drive/folders/1Oxi_Pa_Z4OWXdH3DpobH-1UAT1pW5NYN', '2026-11-16 12:34:48'),
(88, 398, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1m7eTEuuD0Ejdt2dA_UUr5zGVYQmsV_SU', '2026-11-17 05:21:59'),
(89, 396, 74, 'Toe Removal', 'https://drive.google.com/drive/folders/14f_ATSk7aTv_9CAU8bIKVJRKPRQitn8a', '2026-11-17 06:44:54'),
(90, 394, 74, 'menicure pedicure', 'https://drive.google.com/drive/folders/1EqUnCVMWbIrkJ-ubozRZBrW7Tx_OhDhE', '2026-11-17 07:44:12'),
(91, 390, 74, 'dental ad', 'https://drive.google.com/drive/folders/1i3vC8uH1RJDiHOZc4_FgSu0a1M0oc79K', '2026-11-17 10:50:49'),
(92, 384, 74, 'iv drip i8 clinic', 'https://drive.google.com/drive/folders/1Lz4YFxOEY7XKOjA_sj625SZcP1diuVxw', '2026-11-17 12:34:33'),
(93, 382, 74, 'skin radiance', 'https://drive.google.com/drive/folders/1z_8gAbD28UhgAcDVYUTkr9i7bfszi__s', '2026-11-17 13:13:46'),
(94, 409, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1shFGZ4QpXKJvk57vR4E1iyD5FquD57Mm', '2026-11-18 05:42:29'),
(95, 410, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1VWZzvyeADAqxL6EP3AEVKyb6hfwGMT4Z', '2026-11-18 05:44:33'),
(96, 408, 74, 'iv drip', 'https://drive.google.com/drive/folders/1Lz4YFxOEY7XKOjA_sj625SZcP1diuVxw', '2026-11-18 06:15:52'),
(97, 346, 74, '2 videos', 'https://drive.google.com/drive/u/0/folders/1cAa26KAp5AT_CQKFWeBzsXAidC35gUQt', '2026-11-18 09:58:28'),
(98, 412, 74, 'Laser Ad', 'https://drive.google.com/drive/u/0/folders/1UnF0EvPUjmypqHnEMb9w1VlttuWskVJN', '2026-11-18 10:47:08'),
(99, 406, 74, 'Toe Reconstruction', 'https://drive.google.com/drive/folders/1KTtDG-hgTMDPawleC6Uk8m4SlT_ICjM2', '2026-11-18 11:25:42'),
(100, 407, 74, 'Hair Color', 'https://drive.google.com/drive/folders/1ljTbb7ApJQZB2zypEiOuMyTB6g7M-HIY', '2026-11-18 12:26:04'),
(102, 424, 70, 'Drive Link', 'https://www.instagram.com/p/DWSCpZ4EYSA/?mdxt=MTJ3Zjc1cW9pbG11YQ%3D%3D', '2026-11-19 06:05:04'),
(103, 425, 69, 'content', 'https://docs.google.com/document/d/1YKr9GAAAH7J0h2YHgsbydb0BIraY0lntAew6ZreNYlg/edit?usp=sharing', '2026-11-19 06:48:35'),
(104, 385, 74, 'SCAR SUBCISSION', 'https://drive.google.com/drive/folders/1ION2CQwD7aFzbZQuCMXp2m4EQKVbQeXW', '2026-11-19 10:04:46'),
(105, 392, 74, 'smile makeover', 'https://drive.google.com/drive/folders/10QtAEujqIk4AQlHqiKiKHS5xAUDSSt59', '2026-11-19 10:51:51'),
(106, 370, 74, 'Dental Crown', 'https://drive.google.com/drive/folders/1Oi8UaV3Tgh3pMlsUF7RVJW7-tAMizZup', '2026-11-19 11:25:12'),
(108, 429, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1RBoJAAk71RAGPXzLQ06lWr68xkpjngqB', '2026-11-19 12:47:41'),
(109, 427, 74, 'Hair Color', 'https://drive.google.com/drive/folders/1ljTbb7ApJQZB2zypEiOuMyTB6g7M-HIY', '2026-11-19 13:06:06'),
(111, 431, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', '2026-11-20 05:26:59'),
(112, 438, 74, 'AD Text', 'https://drive.google.com/drive/u/0/folders/1GR8yggRtmipmhttq6ZbcvtXmDTRxi64e', '2026-11-20 09:03:01'),
(113, 441, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1vEgBdSDECPSkVz8y3s34GMHEmL7sFMxg?usp=drive_link', '2026-11-20 09:40:01'),
(114, 442, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1CHQEgjPsAE0RLXk6c5llpuEeEliEYymc', '2026-11-20 09:46:13'),
(115, 439, 74, 'nail reel', 'https://drive.google.com/drive/u/0/folders/1x3TFQwiUhNKGHt-p0O4zG07hUWadqGnb', '2026-11-20 10:43:44'),
(116, 429, 74, 'brace placement', 'https://drive.google.com/drive/u/0/folders/1ynLLymQpBp5dcasrYTLl6UH70HymhWpl', '2026-11-20 12:49:00'),
(117, 444, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1CthmDq4tW3TNfWWE-0zJIjblH-we2t1i', '2026-11-23 05:17:46'),
(118, 444, 74, '2 videos skin radiance', 'https://drive.google.com/drive/folders/19LKhvYlja818DMyOVj1s9F8jWqcWDeNR', '2026-11-23 06:50:09'),
(119, 433, 74, 'Face Prp', 'https://drive.google.com/drive/folders/1JZAZbYT8BPiDX6iDAjApfUcZE1FZys8w', '2026-11-23 08:06:08'),
(120, 337, 74, 'haie mesoetharaphy', 'https://drive.google.com/drive/folders/1ttFZBnOoeCxakWl1iCJn9uBunG3b7mbM', '2026-11-23 10:48:17'),
(121, 421, 74, 'viral reel', 'https://drive.google.com/drive/folders/1KP_NLVIWbAKpXTQpjz3EyUu9HOYBlaEF', '2026-11-23 12:18:41'),
(122, 432, 74, '2 VIDEOS naIL ART +HAIR KERATIN', 'https://drive.google.com/drive/folders/155LRmIutu8amNe143XT_Ji5BfrWEHdko', '2026-11-23 13:05:52'),
(123, 453, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1xzym5SEh_3l62jHvDMrTsVjfFVvOF4DU', '2026-11-24 04:49:34'),
(124, 454, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1m7eTEuuD0Ejdt2dA_UUr5zGVYQmsV_SU', '2026-11-24 04:52:40'),
(125, 456, 70, 'Drive Link', 'https://drive.google.com/drive/folders/1I8yaBB_YqQr57eKuRGR6r9hBvQatB5-1', '2026-11-24 05:22:56'),
(126, 422, 74, 'Dimpleplasty', 'https://drive.google.com/drive/u/0/folders/1TfqHZZTcAxFueht44Z879jnyYwzillpm', '2026-11-24 06:11:24'),
(127, 464, 70, 'Drive Link', 'https://www.instagram.com/reels/DflL1DRCcfT/', '2026-11-24 07:36:02'),
(128, 451, 74, '3 reels', 'https://drive.google.com/drive/folders/1TVPD1kPPbZO-kRTyLHJqTbtUr9lGC9k4', '2026-11-24 07:36:42'),
(129, 419, 74, '3 Reels', 'https://drive.google.com/drive/folders/1TVPD1kPPbZO-kRTyLHJqTbtUr9lGC9k4', '2026-11-24 07:37:14'),
(130, 464, 74, 'LIP FILLER', 'https://drive.google.com/drive/u/0/folders/103XFUu2-oxUAcOg8JNERF4jAF0nqJFZd', '2026-11-24 09:19:09'),
(131, 466, 70, 'Drive Link', 'https://drive.google.com/drive/folders/12levcDbqWW8Vz2x-pShjSpUEh2U6Li1g', '2026-11-25 05:03:40'),
(132, 468, 70, 'Drive Link', 'https://drive.google.com/drive/folders/12levcDbqWW8Vz2x-pShjSpUEh2U6Li1g', '2026-11-25 05:05:03'),
(133, 469, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1u_Nb6V4C3u855smcqwWzxjDqwEVq31u5', '2026-11-25 05:18:00'),
(134, 483, 74, 'countdown', 'https://drive.google.com/drive/folders/1K9prSZGRvzP2Kn4tA9s8art7j-XdwuLm', '2026-11-25 10:25:24'),
(135, 489, 74, 'hair mesothrapy', 'https://drive.google.com/drive/folders/1ttFZBnOoeCxakWl1iCJn9uBunG3b7mbM', '2026-11-26 10:14:42'),
(136, 488, 74, 'TRENDING GTA REEL', 'https://drive.google.com/drive/folders/1KP_NLVIWbAKpXTQpjz3EyUu9HOYBlaEF', '2026-11-26 10:23:51'),
(138, 490, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1EHKjaUvzipY5wt7gjQCHijV3ezid4rGF', '2026-11-26 11:06:41'),
(139, 494, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1_EP4b_KRonbBbFVohKT24fm435FE7KHP', '2026-11-30 05:09:17'),
(140, 495, 70, 'Drive Link', 'https://drive.google.com/drive/u/2/folders/1Vd8hSgJEtovF9AzngYOzp0CGk1mh7ySc', '2026-11-30 05:13:04'),
(141, 498, 70, 'Drive Link', 'https://drive.google.com/drive/folders/18rTM4ckCGeyxx-djfCv-DfFI05mTaa5k', '2026-11-30 08:38:42'),
(142, 502, 70, 'Insta Link', 'https://www.instagram.com/_.lamhaa_?gwpx=OG16cml0MXBwaXp5', '2026-11-30 10:09:49');

-- --------------------------------------------------------

--
-- Table structure for table `task_subtasks`
--

CREATE TABLE `task_subtasks` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(30) NOT NULL DEFAULT 'Pending',
  `created_by` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `task_timelogs`
--

CREATE TABLE `task_timelogs` (
  `id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `clock_in` datetime NOT NULL,
  `clock_out` datetime DEFAULT NULL,
  `duration` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `task_timelogs`
--

INSERT INTO `task_timelogs` (`id`, `task_id`, `user_id`, `clock_in`, `clock_out`, `duration`) VALUES
(41, 200, 75, '2026-11-02 11:37:57', '2026-11-02 14:01:54', 143),
(46, 204, 74, '2026-11-02 15:40:07', '2026-11-02 16:10:25', 30),
(47, 205, 74, '2026-11-02 16:10:25', '2026-11-02 18:06:30', 116),
(50, 205, 74, '2026-11-03 09:51:27', '2026-11-03 10:05:21', 13),
(52, 209, 74, '2026-11-03 10:05:21', '2026-11-03 10:45:39', 40),
(53, 210, 75, '2026-11-03 10:24:15', '2026-11-03 12:41:59', 137),
(55, 212, 74, '2026-11-03 11:58:13', '2026-11-03 11:59:42', 1),
(56, 213, 74, '2026-11-03 11:59:42', '2026-11-03 12:14:44', 15),
(57, 214, 74, '2026-11-03 12:14:44', '2026-11-03 13:31:43', 76),
(58, 215, 75, '2026-11-03 12:41:59', '2026-11-03 13:28:59', 47),
(59, 216, 75, '2026-11-03 13:28:59', '2026-11-03 17:39:48', 250),
(60, 213, 74, '2026-11-03 13:36:29', '2026-11-03 14:53:14', 76),
(61, 217, 74, '2026-11-03 14:53:14', '2026-11-03 16:06:04', 72),
(62, 218, 77, '2026-11-03 16:15:20', '2026-11-03 16:16:31', 1),
(63, 219, 77, '2026-11-03 16:16:31', '2026-11-03 18:01:25', 104),
(64, 220, 75, '2026-11-03 17:39:48', '2026-11-03 17:47:21', 7),
(65, 221, 75, '2026-11-03 17:47:21', '2026-11-03 18:10:39', 23),
(66, 222, 77, '2026-11-03 18:01:25', '2026-11-04 09:42:52', 941),
(67, 223, 75, '2026-11-03 18:10:39', '2026-11-04 09:59:36', 948),
(68, 224, 77, '2026-11-04 09:42:52', '2026-11-04 10:26:44', 43),
(69, 217, 74, '2026-11-04 09:58:12', '2026-11-04 10:01:12', 3),
(70, 225, 75, '2026-11-04 09:59:36', '2026-11-04 13:37:30', 217),
(71, 226, 74, '2026-11-04 10:01:12', '2026-11-04 10:46:04', 44),
(72, 227, 77, '2026-11-04 10:26:44', '2026-11-04 16:24:58', 358),
(73, 228, 79, '2026-11-04 10:30:04', '2026-11-04 11:39:46', 69),
(74, 229, 78, '2026-11-04 10:31:21', '2026-11-04 10:32:02', 0),
(76, 209, 74, '2026-11-04 11:05:03', '2026-11-04 14:46:23', 221),
(78, 232, 79, '2026-11-04 11:40:19', '2026-11-04 11:40:52', 0),
(79, 233, 79, '2026-11-04 11:40:52', '2026-11-06 15:33:32', 3112),
(86, 240, 75, '2026-11-04 14:04:49', '2026-11-04 17:38:22', 213),
(88, 212, 74, '2026-11-04 15:32:24', '2026-11-04 15:53:59', 21),
(89, 242, 74, '2026-11-04 15:53:59', '2026-11-04 15:56:29', 2),
(90, 243, 74, '2026-11-04 15:56:29', '2026-11-04 17:25:38', 89),
(92, 245, 75, '2026-11-04 17:38:22', '2026-11-04 17:48:36', 10),
(93, 246, 75, '2026-11-04 17:57:43', '2026-11-05 14:49:41', 1251),
(94, 243, 74, '2026-11-04 18:08:03', '2026-11-04 18:12:07', 4),
(95, 247, 74, '2026-11-05 14:44:36', '2026-11-05 14:46:11', 1),
(97, 226, 74, '2026-11-05 16:32:36', '2026-11-05 17:50:58', 78),
(98, 249, 77, '2026-11-05 17:26:38', '2026-11-06 12:33:01', 1146),
(99, 250, 75, '2026-11-05 18:32:02', '2026-11-06 14:23:25', 1191),
(101, 252, 74, '2026-11-06 10:54:16', '2026-11-06 15:51:20', 297),
(102, 253, 77, '2026-11-06 12:33:01', '2026-11-06 12:46:10', 13),
(103, 254, 77, '2026-11-06 12:46:10', '2026-11-06 14:38:30', 112),
(104, 255, 75, '2026-11-06 14:32:25', '2026-11-06 14:56:24', 23),
(105, 256, 77, '2026-11-06 14:49:33', '2026-11-06 16:22:19', 92),
(106, 257, 75, '2026-11-06 14:56:24', '2026-11-06 15:03:33', 7),
(107, 258, 75, '2026-11-06 16:18:24', '2026-11-06 16:20:11', 1),
(108, 258, 74, '2026-11-06 16:20:11', '2026-11-06 16:22:59', 2),
(109, 259, 77, '2026-11-06 16:22:19', '2026-11-09 13:50:04', 4167),
(110, 260, 74, '2026-11-06 16:22:59', '2026-11-06 17:23:12', 60),
(111, 261, 75, '2026-11-06 16:25:09', '2026-11-06 16:53:18', 28),
(112, 262, 75, '2026-11-06 16:53:18', '2026-11-06 18:03:00', 69),
(113, 263, 74, '2026-11-06 17:23:12', '2026-11-06 17:25:05', 1),
(114, 264, 74, '2026-11-06 17:25:05', '2026-11-06 17:44:21', 19),
(115, 265, 74, '2026-11-06 17:52:55', '2026-11-09 10:30:24', 3877),
(116, 266, 75, '2026-11-06 18:03:00', '2026-11-09 10:28:08', 3865),
(119, 258, 74, '2026-11-09 10:30:24', '2026-11-09 12:22:39', 112),
(121, 270, 76, '2026-11-09 10:41:46', '2026-11-09 11:26:10', 44),
(122, 271, 76, '2026-11-09 11:26:10', '2026-11-09 12:26:58', 60),
(124, 272, 75, '2026-11-09 11:52:53', '2026-11-09 12:00:09', 7),
(125, 273, 75, '2026-11-09 12:00:09', '2026-11-09 12:35:34', 35),
(128, 276, 74, '2026-11-09 12:48:41', '2026-11-09 12:58:31', 9),
(129, 277, 74, '2026-11-09 12:58:31', '2026-11-09 15:06:40', 128),
(130, 278, 76, '2026-11-09 13:12:57', '2026-11-09 13:30:23', 17),
(131, 279, 76, '2026-11-09 13:30:23', '2026-11-09 13:31:27', 1),
(132, 280, 76, '2026-11-09 13:31:27', '2026-11-09 14:00:55', 29),
(133, 281, 79, '2026-11-09 13:42:28', '2026-11-10 11:16:28', 1294),
(134, 282, 77, '2026-11-09 13:50:04', '2026-11-09 13:50:52', 0),
(135, 283, 77, '2026-11-09 13:50:52', '2026-11-09 13:52:10', 1),
(136, 284, 77, '2026-11-09 13:52:10', '2026-11-09 15:07:39', 75),
(137, 285, 76, '2026-11-09 14:00:55', '2026-11-09 14:09:53', 8),
(138, 286, 76, '2026-11-09 14:09:53', '2026-11-09 14:19:23', 9),
(139, 287, 76, '2026-11-09 14:19:23', '2026-11-09 15:40:22', 80),
(144, 292, 74, '2026-11-09 15:06:40', '2026-11-10 09:50:09', 1123),
(145, 293, 77, '2026-11-09 15:07:39', '2026-11-10 09:34:54', 1107),
(146, 294, 75, '2026-11-09 15:11:09', '2026-11-09 17:26:24', 135),
(149, 296, 76, '2026-11-09 16:15:17', '2026-11-09 16:40:08', 24),
(150, 297, 76, '2026-11-09 16:40:08', '2026-11-09 16:41:46', 1),
(151, 298, 76, '2026-11-09 16:41:46', '2026-11-10 14:11:50', 1290),
(153, 300, 74, '2026-11-10 09:50:09', '2026-11-10 14:18:13', 268),
(154, 301, 75, '2026-11-10 10:39:14', '2026-11-10 12:56:01', 136),
(155, 302, 78, '2026-11-10 11:15:28', '2026-11-24 23:23:30', 20888),
(156, 303, 79, '2026-11-10 11:16:28', '2026-11-10 12:12:25', 55),
(157, 304, 79, '2026-11-10 12:12:25', '2026-11-17 14:44:25', 10232),
(158, 305, 76, '2026-11-10 14:11:50', '2026-11-10 14:12:53', 1),
(159, 306, 76, '2026-11-10 14:12:53', '2026-11-10 14:19:07', 6),
(160, 307, 74, '2026-11-10 14:18:13', '2026-11-10 14:21:42', 3),
(161, 308, 76, '2026-11-10 14:19:07', '2026-11-10 14:20:03', 0),
(162, 309, 76, '2026-11-10 14:20:03', '2026-11-10 14:21:04', 1),
(163, 310, 76, '2026-11-10 14:21:04', '2026-11-10 14:21:47', 0),
(164, 311, 74, '2026-11-10 14:21:42', '2026-11-10 14:22:37', 0),
(165, 312, 76, '2026-11-10 14:21:47', '2026-11-10 16:05:25', 103),
(166, 313, 74, '2026-11-10 14:22:37', '2026-11-10 14:33:49', 11),
(167, 314, 74, '2026-11-10 14:33:49', '2026-11-10 14:49:15', 15),
(168, 300, 74, '2026-11-10 14:49:20', '2026-11-10 15:38:45', 49),
(169, 315, 75, '2026-11-10 15:16:04', '2026-11-10 17:17:47', 121),
(170, 316, 76, '2026-11-10 17:26:45', '2026-11-10 17:27:31', 0),
(171, 317, 76, '2026-11-10 17:27:31', '2026-11-11 14:14:18', 1246),
(172, 318, 74, '2026-11-10 17:30:28', '2026-11-11 10:55:23', 1044),
(173, 319, 75, '2026-11-10 17:43:47', '2026-11-11 10:38:53', 1015),
(174, 320, 74, '2026-11-11 11:16:39', '2026-11-11 16:30:36', 313),
(175, 321, 75, '2026-11-11 15:09:56', '2026-11-11 15:56:38', 46),
(176, 322, 76, '2026-11-11 15:14:02', '2026-11-11 15:18:43', 4),
(177, 323, 74, '2026-11-11 16:30:36', '2026-11-12 14:23:11', 1312),
(178, 324, 75, '2026-11-11 17:25:06', '2026-11-11 17:34:00', 8),
(179, 325, 75, '2026-11-11 17:34:00', '2026-11-12 16:52:04', 1398),
(180, 326, 76, '2026-11-11 18:01:31', '2026-11-13 10:37:46', 2436),
(182, 328, 74, '2026-11-12 14:33:57', '2026-11-12 15:34:53', 60),
(183, 329, 74, '2026-11-12 16:44:12', '2026-11-12 16:48:17', 4),
(184, 330, 74, '2026-11-12 16:48:17', '2026-11-12 17:12:24', 24),
(188, 334, 74, '2026-11-12 17:12:24', '2026-11-12 17:14:16', 1),
(189, 335, 74, '2026-11-12 17:14:16', '2026-11-12 17:16:19', 2),
(191, 337, 74, '2026-11-12 17:37:43', '2026-11-13 12:36:20', 1138),
(192, 338, 76, '2026-11-13 10:37:46', '2026-11-13 11:11:06', 33),
(193, 339, 76, '2026-11-13 11:17:39', '2026-11-13 11:29:52', 12),
(194, 340, 76, '2026-11-13 11:29:52', '2026-11-13 11:31:33', 1),
(195, 341, 76, '2026-11-13 11:31:33', '2026-11-13 12:12:57', 41),
(197, 343, 76, '2026-11-13 12:12:57', '2026-11-13 12:35:21', 22),
(199, 345, 75, '2026-11-13 12:35:27', '2026-11-13 13:10:50', 35),
(200, 346, 74, '2026-11-13 12:36:20', '2026-11-13 12:40:11', 3),
(203, 349, 76, '2026-11-13 13:11:22', '2026-11-13 13:16:56', 5),
(204, 350, 76, '2026-11-13 13:16:56', '2026-11-13 14:02:15', 45),
(205, 351, 75, '2026-11-13 13:22:36', '2026-11-13 13:32:14', 9),
(206, 352, 75, '2026-11-13 13:32:14', '2026-11-13 14:46:42', 74),
(207, 353, 76, '2026-11-13 14:02:15', '2026-11-13 14:09:34', 7),
(208, 354, 76, '2026-11-13 14:57:03', '2026-11-13 15:02:51', 5),
(209, 355, 74, '2026-11-13 15:37:27', '2026-11-13 16:22:04', 44),
(210, 356, 76, '2026-11-13 18:03:09', '2026-11-16 10:06:44', 3843),
(214, 360, 82, '2026-11-14 18:32:39', NULL, NULL),
(215, 361, 83, '2026-11-14 18:34:14', NULL, NULL),
(216, 362, 84, '2026-11-14 18:37:00', '2026-11-14 18:39:34', 2),
(217, 363, 84, '2026-11-14 18:40:20', '2026-11-14 18:40:51', 0),
(218, 364, 76, '2026-11-16 10:06:44', '2026-11-16 10:48:25', 41),
(221, 367, 76, '2026-11-16 10:48:25', '2026-11-16 11:47:23', 58),
(222, 368, 76, '2026-11-16 11:47:23', '2026-11-16 12:51:49', 64),
(223, 369, 75, '2026-11-16 11:56:24', '2026-11-16 12:29:29', 33),
(224, 370, 74, '2026-11-16 12:00:08', '2026-11-16 13:42:29', 102),
(225, 371, 75, '2026-11-16 12:29:29', '2026-11-16 13:12:32', 43),
(226, 372, 76, '2026-11-16 12:51:49', '2026-11-16 12:52:35', 0),
(227, 373, 76, '2026-11-16 12:52:35', '2026-11-16 12:53:13', 0),
(228, 374, 76, '2026-11-16 12:53:13', '2026-11-16 12:53:59', 0),
(229, 375, 76, '2026-11-16 12:53:59', '2026-11-16 12:58:56', 4),
(230, 376, 76, '2026-11-16 12:58:56', '2026-11-16 13:00:12', 1),
(231, 377, 76, '2026-11-16 13:00:12', '2026-11-16 13:01:25', 1),
(232, 378, 76, '2026-11-16 13:01:25', '2026-11-16 15:14:54', 133),
(233, 379, 75, '2026-11-16 13:37:50', '2026-11-16 13:39:21', 1),
(234, 380, 75, '2026-11-16 13:39:21', '2026-11-16 14:40:10', 60),
(235, 381, 74, '2026-11-16 13:42:29', '2026-11-16 13:46:50', 4),
(236, 382, 74, '2026-11-16 14:07:23', '2026-11-16 15:18:55', 71),
(237, 383, 76, '2026-11-16 15:14:54', '2026-11-16 16:01:47', 46),
(238, 384, 74, '2026-11-16 15:18:55', '2026-11-16 15:32:54', 13),
(239, 385, 74, '2026-11-16 15:32:54', '2026-11-16 17:27:41', 114),
(240, 386, 76, '2026-11-16 16:01:47', '2026-11-16 17:34:48', 93),
(241, 387, 75, '2026-11-16 17:15:47', '2026-11-16 17:16:53', 1),
(243, 389, 74, '2026-11-16 17:27:41', '2026-11-16 17:31:02', 3),
(244, 390, 74, '2026-11-16 17:31:02', '2026-11-16 17:40:37', 9),
(245, 391, 76, '2026-11-16 17:34:48', '2026-11-17 10:20:04', 1005),
(246, 392, 74, '2026-11-16 17:40:37', '2026-11-16 17:41:28', 0),
(247, 393, 74, '2026-11-16 17:41:28', '2026-11-16 17:51:11', 9),
(248, 394, 74, '2026-11-16 17:51:11', '2026-11-17 10:19:06', 987),
(249, 395, 75, '2026-11-16 17:52:22', '2026-11-17 10:21:59', 989),
(250, 396, 74, '2026-11-17 10:19:06', '2026-11-17 11:43:30', 84),
(252, 398, 75, '2026-11-17 10:21:59', '2026-11-17 10:56:02', 34),
(253, 399, 75, '2026-11-17 10:56:02', '2026-11-17 13:54:15', 178),
(254, 400, 76, '2026-11-17 13:31:39', '2026-11-17 13:33:22', 1),
(255, 401, 76, '2026-11-17 13:33:22', '2026-11-17 13:54:03', 20),
(256, 402, 76, '2026-11-17 13:54:03', '2026-11-18 11:43:09', 1309),
(257, 403, 75, '2026-11-17 13:54:15', '2026-11-17 13:56:02', 1),
(258, 404, 75, '2026-11-17 13:56:02', '2026-11-18 10:11:09', 1215),
(259, 405, 79, '2026-11-17 14:44:25', '2026-11-25 11:16:34', 11312),
(260, 406, 74, '2026-11-17 16:58:20', '2026-11-17 18:11:16', 72),
(261, 407, 74, '2026-11-17 18:11:16', '2026-11-17 18:17:32', 6),
(262, 408, 74, '2026-11-17 18:17:32', '2026-11-18 11:12:05', 1014),
(263, 409, 75, '2026-11-18 10:42:29', '2026-11-18 10:44:33', 2),
(264, 410, 75, '2026-11-18 10:44:33', '2026-11-18 11:14:07', 29),
(265, 411, 75, '2026-11-18 11:14:07', '2026-11-18 13:00:00', 105),
(266, 412, 74, '2026-11-18 11:41:06', '2026-11-18 15:46:06', 245),
(267, 413, 76, '2026-11-18 11:43:09', '2026-11-18 11:45:11', 2),
(268, 414, 76, '2026-11-18 11:45:11', '2026-11-18 12:38:11', 53),
(269, 415, 76, '2026-11-18 12:38:11', '2026-11-18 13:51:32', 73),
(270, 416, 75, '2026-11-18 13:00:58', '2026-11-18 14:32:47', 91),
(271, 417, 75, '2026-11-18 15:47:05', '2026-11-18 16:03:37', 16),
(273, 419, 74, '2026-11-18 16:47:27', '2026-11-19 10:04:33', 1037),
(275, 421, 74, '2026-11-19 10:04:33', '2026-11-19 10:13:34', 9),
(276, 422, 74, '2026-11-19 10:13:34', '2026-11-19 17:46:35', 453),
(278, 424, 76, '2026-11-19 11:05:04', '2026-11-19 14:02:37', 177),
(279, 425, 75, '2026-11-19 11:48:35', '2026-11-19 17:46:44', 358),
(280, 426, 76, '2026-11-19 14:02:37', '2026-11-19 14:47:08', 44),
(281, 427, 74, '2026-11-19 17:46:35', '2026-11-19 17:47:41', 1),
(283, 429, 74, '2026-11-19 17:47:41', '2026-11-19 17:52:15', 4),
(285, 431, 76, '2026-11-20 10:26:59', '2026-11-20 11:51:10', 84),
(286, 432, 74, '2026-11-20 11:04:56', '2026-11-20 11:18:02', 13),
(287, 433, 74, '2026-11-20 11:18:02', '2026-11-20 12:12:55', 54),
(288, 434, 76, '2026-11-20 11:51:10', '2026-11-20 11:58:32', 7),
(289, 435, 76, '2026-11-20 11:58:32', '2026-11-20 11:59:57', 1),
(290, 436, 76, '2026-11-20 11:59:57', '2026-11-20 12:10:15', 10),
(291, 437, 76, '2026-11-20 12:10:15', '2026-11-20 12:32:40', 22),
(292, 438, 74, '2026-11-20 12:12:55', '2026-11-20 12:17:25', 4),
(293, 439, 74, '2026-11-20 12:17:25', '2026-11-20 14:40:01', 142),
(294, 440, 76, '2026-11-20 12:32:40', '2026-11-20 12:49:53', 17),
(295, 441, 74, '2026-11-20 14:40:01', '2026-11-20 14:46:13', 6),
(296, 442, 74, '2026-11-20 14:46:13', '2026-11-23 10:17:46', 4051),
(297, 443, 76, '2026-11-20 15:21:39', '2026-11-23 12:18:31', 4136),
(298, 444, 74, '2026-11-23 10:17:46', '2026-11-23 11:47:19', 89),
(299, 445, 76, '2026-11-23 12:18:31', '2026-11-23 12:36:51', 18),
(300, 446, 76, '2026-11-23 12:39:09', '2026-11-23 13:23:54', 44),
(301, 447, 74, '2026-11-23 14:04:39', '2026-11-23 14:57:53', 53),
(302, 448, 75, '2026-11-23 14:08:07', '2026-11-23 14:31:59', 23),
(303, 449, 76, '2026-11-23 14:22:14', '2026-11-24 10:22:56', 1200),
(304, 450, 75, '2026-11-23 14:31:59', '2026-11-24 09:52:40', 1160),
(305, 451, 74, '2026-11-23 14:57:53', '2026-11-24 09:48:04', 1130),
(306, 452, 74, '2026-11-24 09:48:04', '2026-11-24 09:49:34', 1),
(307, 453, 74, '2026-11-24 09:49:34', '2026-11-24 12:36:02', 166),
(308, 454, 75, '2026-11-24 09:52:40', '2026-11-24 10:03:26', 10),
(310, 456, 76, '2026-11-24 10:22:56', '2026-11-24 10:41:02', 18),
(311, 457, 76, '2026-11-24 10:41:02', '2026-11-24 11:28:31', 47),
(312, 458, 77, '2026-11-24 10:45:07', '2026-11-24 10:49:19', 4),
(313, 459, 77, '2026-11-24 10:49:19', '2026-11-24 10:50:50', 1),
(314, 460, 77, '2026-11-24 10:50:50', '2026-11-24 11:49:32', 58),
(315, 461, 76, '2026-11-24 11:28:31', '2026-11-24 12:07:46', 39),
(316, 462, 77, '2026-11-24 11:49:32', '2026-11-25 14:28:14', 1598),
(317, 463, 76, '2026-11-24 12:07:46', '2026-11-24 14:07:20', 119),
(318, 464, 74, '2026-11-24 12:36:02', '2026-11-24 14:17:47', 101),
(320, 466, 76, '2026-11-25 10:03:40', '2026-11-25 10:04:24', 0),
(321, 467, 76, '2026-11-25 10:04:24', '2026-11-25 10:18:00', 13),
(322, 468, 74, '2026-11-25 10:05:03', '2026-11-25 14:26:40', 261),
(323, 469, 76, '2026-11-25 10:18:00', '2026-11-25 11:23:45', 65),
(324, 470, 79, '2026-11-25 11:16:34', '2026-11-25 13:13:45', 117),
(325, 471, 76, '2026-11-25 11:23:45', '2026-11-25 12:16:03', 52),
(326, 472, 79, '2026-11-25 13:25:22', '2026-11-25 14:20:57', 55),
(327, 473, 79, '2026-11-25 14:20:57', '2026-11-25 14:28:14', 7),
(328, 474, 74, '2026-11-25 14:26:40', '2026-11-25 14:28:14', 1),
(336, 482, 76, '2026-11-25 14:29:58', '2026-11-25 14:39:35', 9),
(337, 483, 74, '2026-11-25 14:52:01', '2026-11-25 15:23:59', 31),
(338, 484, 76, '2026-11-25 14:55:43', '2026-11-25 15:03:32', 7),
(339, 485, 76, '2026-11-25 15:19:21', '2026-11-26 14:31:50', 1392),
(340, 486, 74, '2026-11-26 14:20:12', '2026-11-26 14:46:34', 26),
(341, 487, 76, '2026-11-26 14:31:50', '2026-11-30 11:47:16', 5595),
(342, 488, 74, '2026-11-26 14:46:34', '2026-11-26 15:06:59', 20),
(343, 489, 74, '2026-11-26 15:06:59', '2026-11-26 15:14:30', 7),
(344, 490, 74, '2026-11-26 16:06:41', '2026-11-30 09:54:11', 5387),
(345, 491, 75, '2026-11-26 16:35:37', '2026-11-26 16:36:16', 0),
(346, 492, 74, '2026-11-30 09:54:11', '2026-11-30 09:57:00', 2),
(347, 493, 74, '2026-11-30 09:57:00', NULL, NULL),
(348, 494, 75, '2026-11-30 10:09:17', '2026-11-30 10:13:04', 3),
(349, 495, 75, '2026-11-30 10:13:04', '2026-11-30 11:03:53', 50),
(350, 496, 76, '2026-11-30 11:47:16', '2026-11-30 13:38:42', 111),
(351, 497, 77, '2026-11-30 13:04:58', '2026-11-30 15:27:45', 142),
(352, 498, 76, '2026-11-30 13:38:42', '2026-11-30 14:19:26', 40),
(353, 499, 75, '2026-11-30 14:18:33', '2026-11-30 15:08:01', 49),
(354, 500, 76, '2026-11-30 14:19:26', '2026-11-30 14:51:34', 32),
(355, 501, 75, '2026-11-30 15:08:01', '2026-11-30 15:09:49', 1),
(356, 502, 75, '2026-11-30 15:09:49', '2026-11-30 15:29:59', 20),
(357, 502, 76, '2026-11-30 15:29:59', '2026-12-01 11:33:10', 1203),
(358, 503, 76, '2026-12-01 11:34:14', '2026-12-01 12:03:24', 29),
(359, 504, 76, '2026-12-01 12:03:24', '2026-12-01 12:29:41', 26),
(360, 505, 76, '2026-12-01 12:29:41', '2026-12-01 14:37:41', 128),
(361, 506, 76, '2026-12-01 14:37:41', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `teams`
--

CREATE TABLE `teams` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `team_members`
--

CREATE TABLE `team_members` (
  `id` int(11) NOT NULL,
  `manager_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `api_token` varchar(255) DEFAULT NULL,
  `role` enum('Admin','Manager','Employee','Marketer') NOT NULL,
  `manager_id` int(11) DEFAULT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `organization_id` int(11) DEFAULT NULL,
  `department_id` int(11) DEFAULT NULL,
  `fcm_token` text DEFAULT NULL,
  `expo_push_token` varchar(255) DEFAULT NULL,
  `team_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `api_token`, `role`, `manager_id`, `status`, `created_at`, `organization_id`, `department_id`, `fcm_token`, `expo_push_token`, `team_id`) VALUES
(64, 'Saif', 'Saifshah727@gmail.com', '$2y$10$kmryQw4ujSvyKP3iPgNSwOKdk7q244FokpNI6y7KGGkEh2ogJfpJS', NULL, 'Employee', NULL, 'Active', '2026-07-09 14:38:00', NULL, NULL, NULL, NULL, NULL),
(69, 'CrawalBytes Admin', 'admin@crawalbytes.com', '$2a$12$zWJKALUX3qIzBsrTCImTre5U0lt8GeFZeC0bmk1zAF/m9Ji.RbHFK', NULL, 'Admin', NULL, 'Active', '2026-10-30 05:21:09', 3, 3, NULL, NULL, NULL),
(70, 'hamzashah', 'Test123@gmail.com', '$2y$10$t0xnAboA/5yQ6wHZ9ludQu4CEjCNCDJYzqT5NyU3OSZv6l7pZy5yu', NULL, 'Admin', NULL, 'Active', '2026-10-30 05:25:13', 3, NULL, NULL, NULL, NULL),
(71, 'Nirmal', 'nimralcrawlbytes@gmail.com', '$2y$10$R0.JlzZmoTZqvuTeYrZ5P.Qqie7WCxU/L1JRI5Lak/7Dd8bGCon0e', NULL, 'Admin', NULL, 'Active', '2026-10-30 06:55:59', 3, NULL, NULL, NULL, NULL),
(74, 'Mohsin', 'crawlbytemohsin@gmail.com', '$2y$10$rcDZRo6aAE9CwpD.NTUZuOcqFAvqYVEuxzwbKGgIh1BK996p2FDwq', NULL, 'Employee', NULL, 'Active', '2026-10-30 12:40:07', 3, NULL, NULL, NULL, NULL),
(75, 'Ilyas', 'ollyas.crawalbite@gmail.com', '$2y$10$/lcE5asMbuQmIw/MC1tFquwwHNt0Eg2h.ibuePHKfcff3AhS1BH1.', NULL, 'Employee', NULL, 'Active', '2026-10-30 12:42:27', 3, NULL, NULL, NULL, NULL),
(76, 'Osama', 'Osama@Crawlbytes.com', '$2y$10$SwBn1IHAxzIaKOgZI0mV6eIMsnEXK0gcJA5tvw0xhID.gLpczJDxy', NULL, 'Employee', NULL, 'Active', '2026-10-30 12:46:31', 3, NULL, NULL, NULL, NULL),
(77, 'Naeem', 'Naeem@crawalbytes.com', '$2y$10$3YANYSWHqUsmiLmK1Bo6kOFT8rw3V3Bj.y4qphIN1.jub6vV144cW', NULL, 'Employee', NULL, 'Active', '2026-11-02 05:09:50', 3, NULL, NULL, NULL, NULL),
(78, 'Hamza', 'hamzashahsyed92@gmail.com', '$2y$10$82K524tSRQuMOyrClf1nY.fXaFw/wTDDlE6XCA3gwtt82YvQ06reK', NULL, 'Employee', NULL, 'Active', '2026-11-02 06:37:32', 3, NULL, NULL, NULL, NULL),
(79, 'Nirmal Social Media', 'NirmalSocailmediamanager@crawlbytes.com', '$2y$10$gLjFXIDz5yeLksZZ.L3ZIuS.Tmn/TspqwDaq2R/ZOQ86VUYzgTOO6', NULL, 'Employee', NULL, 'Active', '2026-11-03 11:22:11', 3, NULL, NULL, NULL, NULL),
(80, 'Amnacrawalbite', 'Amna@crawalbite.com', '$2y$10$M8wFViim2vIDGhZ4DpGKx.2k.kKwEHp1TUdqCv5GC2wqEP3z.34EG', NULL, 'Employee', NULL, 'Active', '2026-11-03 12:40:20', 3, NULL, NULL, NULL, NULL),
(81, 'Taimoor', 'Taimoor@gmail.com', '$2y$10$744JdF2iAp7GgGJbU5.a4uWI41/woED9UfDAYAeR3W0JkofVJCWwS', NULL, 'Admin', NULL, 'Active', '2026-11-10 10:37:56', 4, NULL, NULL, NULL, NULL),
(82, 'Zain', 'zain1223@example.com', '$2y$10$hVIK5KvHXBY7aU6zQVHpjuTVYY4o8Usz.Imm6I6DQYrJm6dL27bA6', NULL, 'Employee', NULL, 'Active', '2026-11-14 12:55:26', 4, NULL, NULL, NULL, NULL),
(83, 'Javed', 'Javed@gmail.com', '$2y$10$GDfLHLDyWreQoZsBdXDXz.0ynnyGZucgFc5zQ.gThwIheu1BiLf6C', NULL, 'Employee', NULL, 'Active', '2026-11-14 13:06:13', 4, NULL, NULL, NULL, NULL),
(84, 'meraj', 'meraj@gmail.com', '$2y$10$W0bdirLSBsscaGD5Xh5yQ.g5/tnJnpVN44av/Xg14zftd3nSMau/6', NULL, 'Employee', NULL, 'Active', '2026-11-14 13:36:26', 4, NULL, NULL, NULL, NULL),
(85, 'MarketingPerformance', 'Marketer@gmail.com', '$2y$10$YPyGB1IiEy4mCyyFH9jrWOnOrBAV55UTpRFgp9RN8pzTY8BzHMFy2', NULL, 'Admin', NULL, 'Active', '2026-11-24 11:10:35', 3, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `user_devices`
--

CREATE TABLE `user_devices` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `device_token` varchar(255) NOT NULL,
  `platform` enum('react_native','ios','android') DEFAULT 'react_native',
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_device_tokens`
--

CREATE TABLE `user_device_tokens` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `device_token` text NOT NULL,
  `platform` enum('android','ios') DEFAULT 'android',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_push_tokens`
--

CREATE TABLE `user_push_tokens` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `push_token` varchar(500) NOT NULL,
  `platform` varchar(50) DEFAULT 'unknown',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `last_active` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_task_views`
--

CREATE TABLE `user_task_views` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `task_id` int(11) NOT NULL,
  `last_read_comment_id` int(11) DEFAULT 0,
  `last_viewed_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_task_views`
--

INSERT INTO `user_task_views` (`id`, `user_id`, `task_id`, `last_read_comment_id`, `last_viewed_at`) VALUES
(73, 75, 200, 0, '2026-11-02 10:04:03'),
(74, 75, 200, 0, '2026-11-02 10:04:03'),
(75, 69, 218, 0, '2026-11-03 11:25:11'),
(76, 69, 218, 0, '2026-11-03 11:25:11'),
(77, 77, 218, 31, '2026-11-03 11:35:13'),
(78, 77, 218, 31, '2026-11-03 11:35:13'),
(79, 70, 218, 31, '2026-11-03 12:48:17'),
(80, 70, 218, 31, '2026-11-03 12:48:17'),
(83, 70, 229, 0, '2026-11-04 05:32:51'),
(84, 70, 229, 0, '2026-11-04 05:32:51'),
(85, 71, 233, 0, '2026-11-04 12:43:43'),
(86, 71, 233, 0, '2026-11-04 12:43:43'),
(91, 71, 356, 0, '2026-11-16 06:58:04'),
(92, 71, 356, 0, '2026-11-16 06:58:04');

-- --------------------------------------------------------

--
-- Table structure for table `user_tokens`
--

CREATE TABLE `user_tokens` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `token` varchar(255) NOT NULL,
  `expires_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity_log`
--
ALTER TABLE `activity_log`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_task` (`task_id`);

--
-- Indexes for table `attendance_logs`
--
ALTER TABLE `attendance_logs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_attendance_session_key` (`session_key`),
  ADD KEY `idx_attendance_user_login` (`user_id`,`login_at`),
  ADD KEY `idx_attendance_org_login` (`organization_id`,`login_at`);

--
-- Indexes for table `chat_messages`
--
ALTER TABLE `chat_messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_chat_conversation` (`organization_id`,`sender_id`,`recipient_id`,`id`),
  ADD KEY `idx_chat_unread` (`organization_id`,`recipient_id`,`sender_id`,`read_at`);

--
-- Indexes for table `daily_attendance`
--
ALTER TABLE `daily_attendance`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_daily_attendance_user_date` (`user_id`,`attendance_date`),
  ADD KEY `idx_daily_attendance_org_date` (`organization_id`,`attendance_date`),
  ADD KEY `idx_daily_attendance_user_date` (`user_id`,`attendance_date`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `mobile_notifications`
--
ALTER TABLE `mobile_notifications`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user` (`user_id`),
  ADD KEY `idx_org` (`organization_id`),
  ADD KEY `idx_task` (`task_id`),
  ADD KEY `idx_read` (`read_status`);

--
-- Indexes for table `organizations`
--
ALTER TABLE `organizations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `organization_settings`
--
ALTER TABLE `organization_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `project_members`
--
ALTER TABLE `project_members`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_project_members_project_user` (`project_id`,`user_id`);

--
-- Indexes for table `project_meta`
--
ALTER TABLE `project_meta`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `idx_project_meta_pid` (`project_id`);

--
-- Indexes for table `project_resources`
--
ALTER TABLE `project_resources`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_project_resources_pid` (`project_id`);

--
-- Indexes for table `push_tokens`
--
ALTER TABLE `push_tokens`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `spaces`
--
ALTER TABLE `spaces`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_space_org` (`organization_id`);

--
-- Indexes for table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_tasks_assigned_to` (`assigned_to`),
  ADD KEY `idx_tasks_status` (`status`),
  ADD KEY `idx_tasks_deadline` (`deadline`),
  ADD KEY `idx_tasks_created_at` (`created_at`),
  ADD KEY `idx_tasks_project_id` (`project_id`);

--
-- Indexes for table `task_assignees`
--
ALTER TABLE `task_assignees`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `task_assignments`
--
ALTER TABLE `task_assignments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `task_comments`
--
ALTER TABLE `task_comments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `task_files`
--
ALTER TABLE `task_files`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `task_priorities`
--
ALTER TABLE `task_priorities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `task_revisions`
--
ALTER TABLE `task_revisions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_task_revisions_task` (`task_id`);

--
-- Indexes for table `task_shared_links`
--
ALTER TABLE `task_shared_links`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_task_shared_links_task` (`task_id`);

--
-- Indexes for table `task_subtasks`
--
ALTER TABLE `task_subtasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_task_subtasks_task` (`task_id`);

--
-- Indexes for table `task_timelogs`
--
ALTER TABLE `task_timelogs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `teams`
--
ALTER TABLE `teams`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `team_members`
--
ALTER TABLE `team_members`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_devices`
--
ALTER TABLE `user_devices`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_device_tokens`
--
ALTER TABLE `user_device_tokens`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_push_tokens`
--
ALTER TABLE `user_push_tokens`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_task_views`
--
ALTER TABLE `user_task_views`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_tokens`
--
ALTER TABLE `user_tokens`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activity_log`
--
ALTER TABLE `activity_log`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1211;

--
-- AUTO_INCREMENT for table `attendance_logs`
--
ALTER TABLE `attendance_logs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=313;

--
-- AUTO_INCREMENT for table `chat_messages`
--
ALTER TABLE `chat_messages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=347;

--
-- AUTO_INCREMENT for table `daily_attendance`
--
ALTER TABLE `daily_attendance`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=71;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `mobile_notifications`
--
ALTER TABLE `mobile_notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=792;

--
-- AUTO_INCREMENT for table `organizations`
--
ALTER TABLE `organizations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `organization_settings`
--
ALTER TABLE `organization_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT for table `project_members`
--
ALTER TABLE `project_members`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `project_meta`
--
ALTER TABLE `project_meta`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `project_resources`
--
ALTER TABLE `project_resources`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `push_tokens`
--
ALTER TABLE `push_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `spaces`
--
ALTER TABLE `spaces`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=507;

--
-- AUTO_INCREMENT for table `task_assignees`
--
ALTER TABLE `task_assignees`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `task_assignments`
--
ALTER TABLE `task_assignments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `task_comments`
--
ALTER TABLE `task_comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT for table `task_files`
--
ALTER TABLE `task_files`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=647;

--
-- AUTO_INCREMENT for table `task_priorities`
--
ALTER TABLE `task_priorities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `task_revisions`
--
ALTER TABLE `task_revisions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `task_shared_links`
--
ALTER TABLE `task_shared_links`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=143;

--
-- AUTO_INCREMENT for table `task_subtasks`
--
ALTER TABLE `task_subtasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `task_timelogs`
--
ALTER TABLE `task_timelogs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=362;

--
-- AUTO_INCREMENT for table `teams`
--
ALTER TABLE `teams`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `team_members`
--
ALTER TABLE `team_members`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=86;

--
-- AUTO_INCREMENT for table `user_devices`
--
ALTER TABLE `user_devices`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_device_tokens`
--
ALTER TABLE `user_device_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_push_tokens`
--
ALTER TABLE `user_push_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `user_task_views`
--
ALTER TABLE `user_task_views`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=93;

--
-- AUTO_INCREMENT for table `user_tokens`
--
ALTER TABLE `user_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
