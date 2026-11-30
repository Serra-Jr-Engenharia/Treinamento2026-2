-- CreateTable
CREATE TABLE `reservation` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userid` INTEGER NOT NULL,
    `roomid` INTEGER NOT NULL,
    `data` DATETIME(3) NOT NULL,

    UNIQUE INDEX `reservation_roomid_key`(`roomid`),
    UNIQUE INDEX `reservation_data_key`(`data`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `reservation` ADD CONSTRAINT `reservation_userid_fkey` FOREIGN KEY (`userid`) REFERENCES `user`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `reservation` ADD CONSTRAINT `reservation_roomid_fkey` FOREIGN KEY (`roomid`) REFERENCES `room`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
