export interface UploadOptions {
  folder?: string;
  publicId?: string;
  resourceType?: 'auto' | 'image' | 'video' | 'raw';
  maxFileSize?: number;
}

export interface UploadResult {
  url: string;
  publicId: string;
  secureUrl: string;
  format: string;
  width?: number;
  height?: number;
}

export class StorageService {
  static async uploadImage(
    _file: File | Buffer,
    _options?: UploadOptions
  ): Promise<UploadResult> {
    throw new Error('uploadImage() not implemented');
  }

  static async uploadProfilePhoto(
    _file: File | Buffer
  ): Promise<UploadResult> {
    throw new Error('uploadProfilePhoto() not implemented');
  }

  static async uploadProductImage(
    _file: File | Buffer,
    _productId: string
  ): Promise<UploadResult> {
    throw new Error('uploadProductImage() not implemented');
  }

  static getOptimizedUrl(
    _url: string,
    _width?: number,
    _height?: number
  ): string {
    throw new Error('getOptimizedUrl() not implemented');
  }

  static async delete(_publicId: string): Promise<{ success: boolean }> {
    throw new Error('delete() not implemented');
  }
}
