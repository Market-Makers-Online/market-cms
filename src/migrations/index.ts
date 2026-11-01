import * as migration_20251122_174653 from './20251122_174653';
import * as migration_20251123_184410 from './20251123_184410';
import * as migration_20251128_121218 from './20251128_121218';
import * as migration_20251201_150040 from './20251201_150040';
import * as migration_20251206_135206 from './20251206_135206';
import * as migration_20251206_140808 from './20251206_140808';
import * as migration_20251206_141144 from './20251206_141144';
import * as migration_20251208_041806 from './20251208_041806';
import * as migration_20251208_213827 from './20251208_213827';
import * as migration_20251209_210937 from './20251209_210937';
import * as migration_20251210_201843 from './20251210_201843';
import * as migration_20251214_211150 from './20251214_211150';
import * as migration_20251214_212019 from './20251214_212019';
import * as migration_20251214_212721 from './20251214_212721';
import * as migration_20251215_212624 from './20251215_212624';
import * as migration_20260315_191343 from './20260315_191343';
import * as migration_20260318_003046 from './20260318_003046';
import * as migration_20261024_194931_add_reset_password_requested_at from './20261024_194931_add_reset_password_requested_at';
import * as migration_20261025_125049_add_media_object_key from './20261025_125049_add_media_object_key';
import * as migration_20261028_120000_add_home_banner_copy_fields from './20261028_120000_add_home_banner_copy_fields';

export const migrations = [
  {
    up: migration_20251122_174653.up,
    down: migration_20251122_174653.down,
    name: '20251122_174653',
  },
  {
    up: migration_20251123_184410.up,
    down: migration_20251123_184410.down,
    name: '20251123_184410',
  },
  {
    up: migration_20251128_121218.up,
    down: migration_20251128_121218.down,
    name: '20251128_121218',
  },
  {
    up: migration_20251201_150040.up,
    down: migration_20251201_150040.down,
    name: '20251201_150040',
  },
  {
    up: migration_20251206_135206.up,
    down: migration_20251206_135206.down,
    name: '20251206_135206',
  },
  {
    up: migration_20251206_140808.up,
    down: migration_20251206_140808.down,
    name: '20251206_140808',
  },
  {
    up: migration_20251206_141144.up,
    down: migration_20251206_141144.down,
    name: '20251206_141144',
  },
  {
    up: migration_20251208_041806.up,
    down: migration_20251208_041806.down,
    name: '20251208_041806',
  },
  {
    up: migration_20251208_213827.up,
    down: migration_20251208_213827.down,
    name: '20251208_213827',
  },
  {
    up: migration_20251209_210937.up,
    down: migration_20251209_210937.down,
    name: '20251209_210937',
  },
  {
    up: migration_20251210_201843.up,
    down: migration_20251210_201843.down,
    name: '20251210_201843',
  },
  {
    up: migration_20251214_211150.up,
    down: migration_20251214_211150.down,
    name: '20251214_211150',
  },
  {
    up: migration_20251214_212019.up,
    down: migration_20251214_212019.down,
    name: '20251214_212019',
  },
  {
    up: migration_20251214_212721.up,
    down: migration_20251214_212721.down,
    name: '20251214_212721',
  },
  {
    up: migration_20251215_212624.up,
    down: migration_20251215_212624.down,
    name: '20251215_212624',
  },
  {
    up: migration_20260315_191343.up,
    down: migration_20260315_191343.down,
    name: '20260315_191343',
  },
  {
    up: migration_20260318_003046.up,
    down: migration_20260318_003046.down,
    name: '20260318_003046',
  },
  {
    up: migration_20261024_194931_add_reset_password_requested_at.up,
    down: migration_20261024_194931_add_reset_password_requested_at.down,
    name: '20261024_194931_add_reset_password_requested_at',
  },
  {
    up: migration_20261025_125049_add_media_object_key.up,
    down: migration_20261025_125049_add_media_object_key.down,
    name: '20261025_125049_add_media_object_key'
  },
  {
    up: migration_20261028_120000_add_home_banner_copy_fields.up,
    down: migration_20261028_120000_add_home_banner_copy_fields.down,
    name: '20261028_120000_add_home_banner_copy_fields',
  },
];
