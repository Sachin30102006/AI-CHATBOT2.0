import { motion } from 'motion/react';
import { Settings, User, Bell, Shield, Palette, Globe, Zap, ChevronRight } from 'lucide-react';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Button } from './ui/button';

export function SettingsPage() {
  return (
    <div className="flex-1 flex flex-col px-8 py-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto w-full space-y-8"
      >
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20">
              <Settings className="w-6 h-6 text-purple-400" />
            </div>
            <h1 className="text-4xl bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Settings
            </h1>
          </div>
          <p className="text-gray-400">Manage your account settings and preferences</p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Account Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <User className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl text-white">Account</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-white">Edit Profile</p>
                  <p className="text-sm text-gray-400">Update your name and photo</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-white">Change Password</p>
                  <p className="text-sm text-gray-400">Update your password</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl text-white">Notifications</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <Label htmlFor="push-notifications" className="text-white cursor-pointer">
                    Push Notifications
                  </Label>
                  <p className="text-sm text-gray-400">Receive push notifications</p>
                </div>
                <Switch id="push-notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <Label htmlFor="email-notifications" className="text-white cursor-pointer">
                    Email Notifications
                  </Label>
                  <p className="text-sm text-gray-400">Receive email updates</p>
                </div>
                <Switch id="email-notifications" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <Label htmlFor="sound-effects" className="text-white cursor-pointer">
                    Sound Effects
                  </Label>
                  <p className="text-sm text-gray-400">Play sounds for notifications</p>
                </div>
                <Switch id="sound-effects" defaultChecked />
              </div>
            </div>
          </motion.div>

          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl text-white">Appearance</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <Label htmlFor="dark-mode" className="text-white cursor-pointer">
                    Dark Mode
                  </Label>
                  <p className="text-sm text-gray-400">Use dark theme (enabled)</p>
                </div>
                <Switch id="dark-mode" defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <Label htmlFor="animations" className="text-white cursor-pointer">
                    Animations
                  </Label>
                  <p className="text-sm text-gray-400">Enable smooth animations</p>
                </div>
                <Switch id="animations" defaultChecked />
              </div>
            </div>
          </motion.div>

          {/* Privacy & Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl text-white">Privacy & Security</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-white">Data & Privacy</p>
                  <p className="text-sm text-gray-400">Manage your data</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <Label htmlFor="two-factor" className="text-white cursor-pointer">
                    Two-Factor Authentication
                  </Label>
                  <p className="text-sm text-gray-400">Add extra security</p>
                </div>
                <Switch id="two-factor" />
              </div>
            </div>
          </motion.div>

          {/* Language & Region */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl text-white">Language & Region</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-white">Language</p>
                  <p className="text-sm text-gray-400">English (US)</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-white">Time Zone</p>
                  <p className="text-sm text-gray-400">UTC-5 (Eastern Time)</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </motion.div>

          {/* Advanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl text-white">Advanced</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div>
                  <Label htmlFor="developer-mode" className="text-white cursor-pointer">
                    Developer Mode
                  </Label>
                  <p className="text-sm text-gray-400">Enable advanced features</p>
                </div>
                <Switch id="developer-mode" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div>
                  <p className="text-white">Clear Cache</p>
                  <p className="text-sm text-gray-400">Free up space</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                >
                  Clear
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="pt-6 pb-8 space-y-4"
        >
          <Separator className="bg-white/10" />
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50"
            >
              Sign Out
            </Button>
            <Button
              variant="outline"
              className="flex-1 border-white/10 text-gray-400 hover:bg-white/5"
            >
              Delete Account
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
