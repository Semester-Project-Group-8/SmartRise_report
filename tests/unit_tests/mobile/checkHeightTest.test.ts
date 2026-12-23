    it('sends the height in mm', async () => {
        mockRequest.mockResolvedValue({ message: 'ok' });

        await setDeskHeight(72.5, 'ext-1');

        expect(mockRequest).toHaveBeenCalledWith('/api/desks/ext-1/height', {
            method: 'PATCH',
            body: JSON.stringify({ position_mm: 725 }),
        });
    });

    it('throws an error when the height is 29 (too low)', async () => {
        await expect(setDeskHeight(29, 'ext-1')).rejects.toThrow('Height must be between 30 and 150 cm.');
        expect(mockRequest).not.toHaveBeenCalled();
    });

    it('throws an error when the height is 151 (too high)', async () => {
        await expect(setDeskHeight(151, 'ext-1')).rejects.toThrow('Height must be between 30 and 150 cm.');
        expect(mockRequest).not.toHaveBeenCalled();
    });

    it('throws an error when the height is not a number', async () => {
        await expect(setDeskHeight(NaN, 'ext-1')).rejects.toThrow('Height must be between 30 and 150 cm.');
        expect(mockRequest).not.toHaveBeenCalled();
    });

    it('accepts the lowest height 30', async () => {
        mockRequest.mockResolvedValue({ message: 'ok' });

        await setDeskHeight(30, 'ext-1');

        expect(mockRequest).toHaveBeenCalledWith('/api/desks/ext-1/height', {
            method: 'PATCH',
            body: JSON.stringify({ position_mm: 300 }),
        });
    });

    it('accepts the highest height 150', async () => {
        mockRequest.mockResolvedValue({ message: 'ok' });

        await setDeskHeight(150, 'ext-1');

        expect(mockRequest).toHaveBeenCalledWith('/api/desks/ext-1/height', {
            method: 'PATCH',
            body: JSON.stringify({ position_mm: 1500 }),
        });
    });