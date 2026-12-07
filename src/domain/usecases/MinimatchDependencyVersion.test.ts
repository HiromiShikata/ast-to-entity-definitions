describe('MinimatchDependencyVersion', () => {
  describe('installed version', () => {
    it('is at least 11.0.10, the first version patching GHSA-3924-r96c-gp9w (minimatch 11.0.8 to 11.0.9)', () => {
      const isVersionAtLeastMinimum = (
        installedVersion: string,
        minimumRequiredVersion: string,
      ): boolean => {
        const installedVersionParts = installedVersion.split('.').map(Number);
        const minimumRequiredVersionParts = minimumRequiredVersion
          .split('.')
          .map(Number);
        const partCount = Math.max(
          installedVersionParts.length,
          minimumRequiredVersionParts.length,
        );
        for (let partIndex = 0; partIndex < partCount; partIndex += 1) {
          const installedPart = installedVersionParts[partIndex] ?? 0;
          const minimumRequiredPart =
            minimumRequiredVersionParts[partIndex] ?? 0;
          if (installedPart > minimumRequiredPart) {
            return true;
          }
          if (installedPart < minimumRequiredPart) {
            return false;
          }
        }
        return true;
      };

      const installedMinimatchVersion: string =
        require('minimatch/package.json').version;
      const firstVersionPatchingGhsa3924R96cGw = '11.0.10';

      expect(
        isVersionAtLeastMinimum(
          installedMinimatchVersion,
          firstVersionPatchingGhsa3924R96cGw,
        ),
      ).toBe(true);
    });
  });
});
